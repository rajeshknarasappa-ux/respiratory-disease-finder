"""
train_model.py — Aegis AI Respiratory Disease Classifier
Trains on all usable CSV files from the cleaned data folder.
Outputs model_data.json for the browser-based Bernoulli Naive Bayes.
"""
import csv, json, math, os, re
from collections import Counter, defaultdict

DATA_DIR = r"c:\Users\rajes\OneDrive\Pictures\Documents\biology_abl\cleaned data"
OUT_FILE = r"c:\Users\rajes\OneDrive\Pictures\Documents\biology_abl\model_data.json"

# ─── Symptom canonicalization ────────────────────────────────────────────────
# Map all symptom variants to a canonical set of 28 symptoms
SYMPTOM_MAP = {
    # cough
    'cough': 'cough', 'chronic cough': 'cough', 'persistent cough': 'cough',
    'a cough that lasts more than three weeks': 'cough', 'productive cough': 'cough',
    'a dry': 'cough', 'dry cough': 'cough', 'coughing up yellow or green mucus daily': 'cough',
    # fever
    'fever': 'fever', 'high fever': 'fever', 'low-grade fever': 'fever',
    'mild fever': 'fever', 'high-grade fever': 'fever',
    # shortness of breath
    'shortness of breath': 'shortness of breath', 'breathlessness': 'shortness of breath',
    'difficulty breathing': 'shortness of breath', 'dyspnea': 'shortness of breath',
    'breathing difficulty': 'shortness of breath', 'rapid breathing': 'shortness of breath',
    'difficulty breathing when lying down': 'shortness of breath',
    'reduced exercise tolerance': 'shortness of breath', 'labored breathing': 'shortness of breath',
    # chest pain
    'chest pain': 'chest pain', 'chest tightness': 'chest pain', 'pleuritic chest pain': 'chest pain',
    'chest discomfort': 'chest pain', 'chest tightness or chest pain': 'chest pain',
    'sharp chest pain': 'chest pain', 'tightness in chest': 'chest pain',
    # wheezing
    'wheezing': 'wheezing',
    # fatigue
    'fatigue': 'fatigue', 'tiredness': 'fatigue', 'malaise': 'fatigue',
    'feeling run-down or tired': 'fatigue', 'exhaustion': 'fatigue', 'weakness': 'fatigue',
    # sore throat
    'sore throat': 'sore throat', 'throat pain': 'sore throat',
    # runny nose
    'runny nose': 'runny nose', 'nasal discharge': 'runny nose', 'rhinorrhea': 'runny nose',
    'postnasal drip': 'runny nose', 'mucus': 'runny nose',
    # sneezing
    'sneezing': 'sneezing',
    # headache
    'headache': 'headache', 'sinus headache': 'headache',
    # body ache
    'body ache': 'body ache', 'body aches': 'body ache', 'myalgia': 'body ache',
    'general body aches': 'body ache',
    # chills
    'chills': 'chills', 'rigors': 'chills', 'cold sweats': 'chills',
    # nausea
    'nausea': 'nausea',
    # vomiting
    'vomiting': 'vomiting',
    # diarrhea
    'diarrhea': 'diarrhea',
    # loss of appetite
    'loss of appetite': 'loss of appetite', 'appetite loss': 'loss of appetite',
    'decreased appetite': 'loss of appetite', 'poor appetite': 'loss of appetite',
    'loss of appetite and unintentional weight loss': 'loss of appetite',
    # weight loss
    'weight loss': 'weight loss', 'unintentional weight loss': 'weight loss',
    'unexplained weight loss': 'weight loss',
    # night sweats
    'night sweats': 'night sweats', 'sweating': 'night sweats',
    'excessive sweating': 'night sweats', 'profuse sweating': 'night sweats',
    # swollen lymph nodes
    'swollen lymph nodes': 'swollen lymph nodes', 'lymphadenopathy': 'swollen lymph nodes',
    'swollen glands': 'swollen lymph nodes',
    # nasal congestion
    'nasal congestion': 'nasal congestion', 'stuffy nose': 'nasal congestion',
    'blocked nose': 'nasal congestion', 'congestion': 'nasal congestion',
    'chest congestion': 'nasal congestion',
    # muscle pain
    'muscle pain': 'muscle pain', 'muscle aches': 'muscle pain',
    'muscle cramps': 'muscle pain',
    # sputum production
    'sputum production': 'sputum production', 'sputum': 'sputum production',
    'phlegm': 'sputum production', 'expectoration': 'sputum production',
    # hemoptysis
    'hemoptysis': 'hemoptysis', 'coughing up blood': 'hemoptysis',
    'blood in sputum': 'hemoptysis', 'bloody sputum': 'hemoptysis',
    'blood-streaked sputum': 'hemoptysis',
    # cyanosis
    'cyanosis': 'cyanosis', 'bluish skin': 'cyanosis', 'blue lips': 'cyanosis',
    'bluish discoloration': 'cyanosis', 'bluish lips or fingertips': 'cyanosis',
    # joint pain
    'joint pain': 'joint pain', 'arthralgia': 'joint pain',
    # rash
    'rash': 'rash', 'skin rash': 'rash',
    # abdominal pain
    'abdominal pain': 'abdominal pain', 'stomach pain': 'abdominal pain',
    # dizziness
    'dizziness': 'dizziness', 'lightheadedness': 'dizziness',
    # hoarseness
    'hoarseness': 'hoarseness', 'voice changes': 'hoarseness',
    'loss of voice': 'hoarseness', 'hoarse voice': 'hoarseness',
    'stridor': 'hoarseness',
}

CANONICAL_SYMPTOMS = sorted(set(SYMPTOM_MAP.values()))
print(f"Canonical symptoms ({len(CANONICAL_SYMPTOMS)}): {CANONICAL_SYMPTOMS}")

# ─── Disease name normalization ──────────────────────────────────────────────
# Maps raw disease names → canonical name. Many duplicates exist across files.
DISEASE_NORM = {}

def add_norm(variants, canonical):
    for v in variants:
        DISEASE_NORM[v.strip().lower()] = canonical

# Build normalization map
add_norm(['Acute bronchiolitis', 'acute bronchiolitis'], 'Acute Bronchiolitis')
add_norm(['Acute Bronchitis', 'Acute bronchitis', 'acute bronchitis'], 'Acute Bronchitis')
add_norm(['Acute exacerbation of COPD', 'Acute exacerbation of COPD (AECOPD)',
          'COPD exacerbation with red-flag features', 'Severe exacerbation of COPD'], 'Acute Exacerbation of COPD')
add_norm(['Acute laryngitis and tracheitis'], 'Acute Laryngotracheitis')
add_norm(['Acute lower respiratory infection'], 'Acute Lower Respiratory Infection')
add_norm(['Acute pharyngitis'], 'Acute Pharyngitis')
add_norm(['Acute Respiratory Distress Syndrome', 'Acute respiratory distress syndrome',
          'Adult respiratory distress syndrome'], 'Acute Respiratory Distress Syndrome (ARDS)')
add_norm(['Acute respiratory infection (general presentation)'], 'Acute Respiratory Infection')
add_norm(['Acute sinusitis', 'Acute Sinusitis'], 'Acute Sinusitis')
add_norm(['Acute tonsillitis'], 'Acute Tonsillitis')
add_norm(['Acute Upper Respiratory Infection (Acute URI)',
          'Acute upper respiratory infection (respiratory catarrh)'], 'Acute Upper Respiratory Infection (URI)')
add_norm(['Allergic rhinitis', 'Allergic Rhinitis',
          'Vasomotor and allergic rhinitis'], 'Allergic Rhinitis')
add_norm(['Asbestosis'], 'Asbestosis')
add_norm(['Aspergillosis'], 'Aspergillosis')
add_norm(['Aspiration pneumonitis', 'Pneumonitis due to solids and liquids'], 'Aspiration Pneumonitis')
add_norm(['Asthma', 'Bronchial Asthma', 'Acute asthma',
          'Acute asthma exacerbation', 'Severe acute asthma',
          'Life-threatening asthma exacerbation', 'Status asthmaticus',
          'Occupational asthma'], 'Asthma')
add_norm(['Asthma\u2013COPD overlap', 'Asthma-COPD Overlap Syndrome', 'Asthma-COPD overlap'], 'Asthma-COPD Overlap Syndrome')
add_norm(['Bacterial pneumonia'], 'Bacterial Pneumonia')
add_norm(['Bronchiectasis'], 'Bronchiectasis')
add_norm(['Bronchiolitis', 'bronchiolitis'], 'Bronchiolitis')
add_norm(['Bronchitis', 'bronchitis'], 'Bronchitis')
add_norm(['COVID-19'], 'COVID-19')
add_norm(['Chronic bronchitis', 'Chronic Bronchitis'], 'Chronic Bronchitis')
add_norm(['Chronic cough'], 'Chronic Cough')
add_norm(['Chronic diseases of tonsils and adenoids'], 'Chronic Diseases of Tonsils and Adenoids')
add_norm(['Chronic laryngitis and laryngotracheitis'], 'Chronic Laryngotracheitis')
add_norm(['Chronic obstructive pulmonary disease', 'Chronic Obstructive Pulmonary Disease (COPD)',
          'Chronic obstructive pulmonary disease (COPD)', 'chronic obstructive pulmonary disease'], 'Chronic Obstructive Pulmonary Disease (COPD)')
add_norm(['Chronic rhinitis, nasopharyngitis and pharyngitis', 'Chronic rhinosinusitis'], 'Chronic Rhinitis')
add_norm(['Chronic sinusitis'], 'Chronic Sinusitis')
add_norm(['Common Cold', 'common cold'], 'Common Cold')
add_norm(['Community-Acquired Pneumonia (CAP)', 'Community-acquired pneumonia (CAP)'], 'Community-Acquired Pneumonia')
add_norm(['Croup', 'Acute obstructive laryngitis and epiglottitis'], 'Croup')
add_norm(['Cystic fibrosis'], 'Cystic Fibrosis')
add_norm(['Emphysema'], 'Emphysema')
add_norm(['Empyema', 'Pyothorax'], 'Empyema')
add_norm(['Epiglottitis'], 'Epiglottitis')
add_norm(['Flu', 'Influenza', 'Influenza (Flu)'], 'Influenza')
add_norm(['Goodpasture syndrome'], 'Goodpasture Syndrome')
add_norm(['Hemothorax'], 'Hemothorax')
add_norm(['Histoplasmosis'], 'Histoplasmosis')
add_norm(['Hypersensitivity pneumonitis'], 'Hypersensitivity Pneumonitis')
add_norm(['Idiopathic pulmonary fibrosis'], 'Idiopathic Pulmonary Fibrosis')
add_norm(['Infectious pneumonia'], 'Infectious Pneumonia')
add_norm(['Interstitial lung disease', 'Interstitial Lung Disease',
          'Interstitial lung disease / pulmonary fibrosis'], 'Interstitial Lung Disease')
add_norm(['Laryngitis'], 'Laryngitis')
add_norm(["Legionnaires' disease", "Legionnaires' Disease"], "Legionnaires' Disease")
add_norm(['Lung Cancer', 'Lung cancer'], 'Lung Cancer')
add_norm(['Mesothelioma'], 'Mesothelioma')
add_norm(['Nasal polyp', 'Nasal polyps'], 'Nasal Polyp')
add_norm(['Obesity hypoventilation syndrome', 'Obstructive sleep apnea'], 'Obesity Hypoventilation Syndrome')
add_norm(['Peritonsillar abscess'], 'Peritonsillar Abscess')
add_norm(['Pharyngitis'], 'Pharyngitis')
add_norm(['Pleural effusion', 'Pleural effusion in conditions classified elsewhere',
          'Pleural effusion, not elsewhere classified'], 'Pleural Effusion')
add_norm(['Pleural plaque', 'Pleural plaques'], 'Pleural Plaque')
add_norm(['Pleurisy'], 'Pleurisy')
add_norm(['Pneumoconiosis'], 'Pneumoconiosis')
add_norm(['Pneumonia', 'Pneumonia / Lower respiratory tract infection (LRTI)'], 'Pneumonia')
add_norm(['Pneumothorax'], 'Pneumothorax')
add_norm(['Postprocedural respiratory disorders'], 'Postprocedural Respiratory Disorders')
add_norm(['Pulmonary alveolar proteinosis'], 'Pulmonary Alveolar Proteinosis')
add_norm(['Pulmonary contusion'], 'Pulmonary Contusion')
add_norm(['Pulmonary edema', 'Pulmonary oedema'], 'Pulmonary Edema')
add_norm(['Pulmonary embolism'], 'Pulmonary Embolism')
add_norm(['Pulmonary eosinophilia, not elsewhere classified'], 'Pulmonary Eosinophilia')
add_norm(['Pulmonary fibrosis'], 'Pulmonary Fibrosis')
add_norm(['Pulmonary hypertension'], 'Pulmonary Hypertension')
add_norm(['Abscess of lung and mediastinum'], 'Lung Abscess')
add_norm(['Respiratory failure', 'Respiratory Failure (warning signs)'], 'Respiratory Failure')
add_norm(['Respiratory conditions due to inhalation of chemicals, gases, fumes and vapours'], 'Inhalation Injury')
add_norm(['Respiratory conditions due to other external agents'], 'Environmental Respiratory Disease')
add_norm(['Respiratory syncytial virus', 'Respiratory syncytial virus infection'], 'RSV Infection')
add_norm(['Sarcoidosis'], 'Sarcoidosis')
add_norm(['Silicosis'], 'Silicosis')
add_norm(['Sinusitis'], 'Sinusitis')
add_norm(['Sleep Apnea', 'Sleep apnea', 'sleep apnea'], 'Sleep Apnea')
add_norm(['Tonsillitis'], 'Tonsillitis')
add_norm(['Tracheitis'], 'Tracheitis')
add_norm(['Tracheobronchomalacia'], 'Tracheobronchomalacia')
add_norm(['Tuberculosis', 'Tuberculosis (TB)'], 'Tuberculosis')
add_norm(['Viral pneumonia'], 'Viral Pneumonia')
add_norm(['Whooping cough'], 'Whooping Cough')
add_norm(['Airway disease due to specific organic dust'], 'Occupational Lung Disease')

def norm_disease(raw):
    """Normalize a raw disease name to its canonical form."""
    s = raw.strip()
    key = s.lower()
    if key in DISEASE_NORM:
        return DISEASE_NORM[key]
    # Title-case fallback for unknown diseases
    return s.title() if s == s.lower() else s

def norm_symptom(raw):
    """Map a raw symptom string to canonical symptom, or None if not recognized."""
    s = raw.strip().lower()
    if s in SYMPTOM_MAP:
        return SYMPTOM_MAP[s]
    # Try partial matching for common patterns
    if 'cough' in s: return 'cough'
    if 'fever' in s: return 'fever'
    if 'breath' in s or 'dyspnea' in s: return 'shortness of breath'
    if 'chest' in s and ('pain' in s or 'tight' in s or 'discomfort' in s): return 'chest pain'
    if 'wheez' in s: return 'wheezing'
    if 'fatigu' in s or 'tired' in s or 'malaise' in s or 'weak' in s: return 'fatigue'
    if 'sore throat' in s or 'throat pain' in s: return 'sore throat'
    if 'runny' in s or 'rhinorrh' in s: return 'runny nose'
    if 'sneez' in s: return 'sneezing'
    if 'headache' in s: return 'headache'
    if 'body ache' in s or 'myalgia' in s: return 'body ache'
    if 'chill' in s or 'rigor' in s: return 'chills'
    if 'nausea' in s: return 'nausea'
    if 'vomit' in s: return 'vomiting'
    if 'diarr' in s: return 'diarrhea'
    if 'appetite' in s: return 'loss of appetite'
    if 'weight' in s and 'loss' in s: return 'weight loss'
    if 'night sweat' in s or 'sweating' in s or 'sweat' in s: return 'night sweats'
    if 'lymph' in s or 'swollen gland' in s: return 'swollen lymph nodes'
    if 'congestion' in s or 'stuffy' in s or 'blocked nose' in s: return 'nasal congestion'
    if 'muscle' in s and ('pain' in s or 'ache' in s): return 'muscle pain'
    if 'sputum' in s or 'phlegm' in s or 'mucus' in s: return 'sputum production'
    if 'blood' in s and ('cough' in s or 'sputum' in s): return 'hemoptysis'
    if 'hemoptysis' in s: return 'hemoptysis'
    if 'cyan' in s or 'blue' in s: return 'cyanosis'
    if 'joint' in s and 'pain' in s: return 'joint pain'
    if 'rash' in s: return 'rash'
    if 'abdominal' in s or 'stomach' in s: return 'abdominal pain'
    if 'dizz' in s or 'lightheaded' in s: return 'dizziness'
    if 'hoarse' in s or 'voice' in s or 'stridor' in s: return 'hoarseness'
    return None

# ─── Data loading ────────────────────────────────────────────────────────────
# Each record: (disease, set_of_symptoms)
records = []

# File 1: Respiratory disease-symptom data - Final verified (1).csv
# Format: Disease, Symptom 1..16
print("\n── Loading: Final verified data ──")
fpath = os.path.join(DATA_DIR, "Respiratory disease-symptom data - Final verified (1).csv")
with open(fpath, 'r', encoding='utf-8', errors='replace') as f:
    reader = csv.reader(f)
    headers = next(reader)
    for row in reader:
        if not row or not row[0].strip():
            continue
        disease = norm_disease(row[0])
        syms = set()
        for cell in row[1:]:
            s = norm_symptom(cell)
            if s:
                syms.add(s)
        if syms:
            records.append((disease, syms))
print(f"  Records: {len(records)}")

# File 2: cleaned_kaggle_respiratory_symptoms.csv
# Format: Symptoms, Age, Sex, Disease, Treatment, Nature (one symptom per row)
# Need to group by implicit patient (consecutive rows with same disease?)
# Actually each row is an independent observation. We'll aggregate by grouping
# consecutive rows of the same disease.
print("\n── Loading: Kaggle respiratory symptoms ──")
fpath = os.path.join(DATA_DIR, "cleaned_kaggle_respiratory_symptoms.csv")
kaggle_records = []
with open(fpath, 'r', encoding='utf-8', errors='replace') as f:
    reader = csv.reader(f)
    headers = next(reader)
    # Group: collect all symptom rows, then create records per disease with all its symptoms
    disease_symptoms = defaultdict(set)
    for row in reader:
        if len(row) < 4 or not row[3].strip():
            continue
        disease = norm_disease(row[3])
        s = norm_symptom(row[0])
        if s:
            disease_symptoms[disease].add(s)
    # For each disease, create synthetic records (replicate to give weight)
    for disease, syms in disease_symptoms.items():
        if syms:
            for _ in range(50):  # 50 copies per disease to give adequate weight
                records.append((disease, syms))
            kaggle_records.append((disease, len(syms)))
print(f"  Diseases found: {len(kaggle_records)}")
for d, n in sorted(kaggle_records):
    print(f"    {d}: {n} symptoms")

# File 3: cleaned_patient_symptom_records.csv
# Format: Patient_ID, Age, Gender, Symptoms(comma-sep), Symptom_Count, Disease
print("\n── Loading: Patient symptom records ──")
fpath = os.path.join(DATA_DIR, "cleaned_patient_symptom_records.csv")
count_before = len(records)
with open(fpath, 'r', encoding='utf-8', errors='replace') as f:
    reader = csv.reader(f)
    headers = next(reader)
    for row in reader:
        if len(row) < 6 or not row[5].strip():
            continue
        disease = norm_disease(row[5])
        syms = set()
        for s_raw in row[3].split(','):
            s = norm_symptom(s_raw)
            if s:
                syms.add(s)
        if syms:
            records.append((disease, syms))
print(f"  Records added: {len(records) - count_before}")

# File 4: cleaned_respiratory_diseases.csv
# Format: Disease, Sub_Disease, Symptom_1..12
print("\n── Loading: Respiratory diseases reference ──")
fpath = os.path.join(DATA_DIR, "cleaned_respiratory_diseases.csv")
count_before = len(records)
with open(fpath, 'r', encoding='utf-8', errors='replace') as f:
    reader = csv.reader(f)
    headers = next(reader)
    for row in reader:
        if not row or not row[0].strip():
            continue
        disease = norm_disease(row[0])
        syms = set()
        # Symptoms are in columns 2-13 (index 2 to 13)
        for cell in row[2:14]:
            s = norm_symptom(cell)
            if s:
                syms.add(s)
        if syms:
            # Replicate 10x as these are reference entries (fewer rows)
            for _ in range(10):
                records.append((disease, syms))
print(f"  Records added: {len(records) - count_before}")

# File 5: cleaned_comorbidity_symptoms.csv
# Format: Condition, Symptom_1..8, Reference_DOI
# Only include respiratory diseases, skip pure cardiac/metabolic conditions
print("\n── Loading: Comorbidity symptoms ──")
SKIP_CONDITIONS = {'hypertension', 'coronary artery disease', 'heart failure',
                   'type 2 diabetes mellitus', 'chronic kidney disease', 'obesity',
                   'depression', 'anxiety', 'osteoporosis', 'osteoarthritis',
                   'dyslipidemia', 'atrial fibrillation', 'cardiac arrhythmias',
                   'gerd'}
fpath = os.path.join(DATA_DIR, "cleaned_comorbidity_symptoms.csv")
count_before = len(records)
with open(fpath, 'r', encoding='utf-8', errors='replace') as f:
    reader = csv.reader(f)
    headers = next(reader)
    for row in reader:
        if not row or not row[0].strip():
            continue
        cond = row[0].strip()
        if cond.lower() in SKIP_CONDITIONS:
            continue
        disease = norm_disease(cond)
        syms = set()
        for cell in row[1:9]:
            s = norm_symptom(cell)
            if s:
                syms.add(s)
        if syms:
            for _ in range(10):
                records.append((disease, syms))
print(f"  Records added: {len(records) - count_before}")

# ─── Summary ─────────────────────────────────────────────────────────────────
all_diseases = sorted(set(d for d, _ in records))
print(f"\n{'='*60}")
print(f"Total records: {len(records)}")
print(f"Unique diseases: {len(all_diseases)}")
print(f"Canonical symptoms: {len(CANONICAL_SYMPTOMS)}")
print(f"\nAll {len(all_diseases)} diseases:")
for d in all_diseases:
    count = sum(1 for r in records if r[0] == d)
    print(f"  {d}: {count} records")

# ─── Train Bernoulli Naive Bayes ─────────────────────────────────────────────
print(f"\n{'='*60}")
print("Training Bernoulli Naive Bayes...")

N = len(records)
disease_counts = Counter(d for d, _ in records)

# Class priors P(D)
class_priors = {}
for d in all_diseases:
    class_priors[d] = round(disease_counts[d] / N, 6)

# Feature probabilities P(S|D) with Laplace smoothing (alpha=1)
feature_probs = {}
for d in all_diseases:
    disease_records = [(dis, syms) for dis, syms in records if dis == d]
    nd = len(disease_records)
    feature_probs[d] = {}
    for s in CANONICAL_SYMPTOMS:
        count_s = sum(1 for _, syms in disease_records if s in syms)
        # Laplace smoothing
        feature_probs[d][s] = round((count_s + 1) / (nd + 2), 5)

# ─── Evaluate (Top-1, Top-3, Top-5 accuracy on training data) ───────────────
print("Evaluating on training data...")
top1 = top3 = top5 = 0
# Sample for speed if large
import random
random.seed(42)
sample = random.sample(records, min(5000, len(records)))

for true_disease, true_syms in sample:
    # Predict
    scores = []
    for d in all_diseases:
        log_prob = math.log(class_priors[d])
        for s in CANONICAL_SYMPTOMS:
            p = feature_probs[d][s]
            if s in true_syms:
                log_prob += math.log(p)
            else:
                log_prob += math.log(1 - p)
        scores.append((d, log_prob))
    scores.sort(key=lambda x: -x[1])
    top_diseases = [s[0] for s in scores]
    if top_diseases[0] == true_disease:
        top1 += 1
    if true_disease in top_diseases[:3]:
        top3 += 1
    if true_disease in top_diseases[:5]:
        top5 += 1

n_sample = len(sample)
metrics = {
    'top1_accuracy': round(top1 / n_sample * 100, 2),
    'top3_accuracy': round(top3 / n_sample * 100, 2),
    'top5_accuracy': round(top5 / n_sample * 100, 2),
    'total_records': N,
    'num_diseases': len(all_diseases),
    'num_symptoms': len(CANONICAL_SYMPTOMS),
    'sample_size': n_sample,
}
print(f"\nMetrics:")
for k, v in metrics.items():
    print(f"  {k}: {v}")

# ─── Export model_data.json ──────────────────────────────────────────────────
model_data = {
    'all_diseases': all_diseases,
    'all_symptoms': CANONICAL_SYMPTOMS,
    'disease_counts': dict(disease_counts),
    'total_records': N,
    'class_priors': class_priors,
    'feature_probabilities': feature_probs,
    'metrics': metrics,
}

with open(OUT_FILE, 'w', encoding='utf-8') as f:
    json.dump(model_data, f, indent=2, ensure_ascii=False)

print(f"\n✅ Model saved to {OUT_FILE}")
print(f"   {len(all_diseases)} diseases × {len(CANONICAL_SYMPTOMS)} symptoms")

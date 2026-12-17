// Aegis AI — Comprehensive Respiratory Disease Engine (82 Respiratory Diseases)
// Global State
let activeSymptoms = [];
let classifier = null;
let selectedDisease = "";

// Cleaned Respiratory Glossary (from cleaned_respiratory_glossary.csv)
const GLOSSARY_DATA = [
    {
        "type": "Disease",
        "term": "Acute sinusitis",
        "definition": "Sudden infection or swelling in the spaces around the nose."
    },
    {
        "type": "Disease",
        "term": "Acute pharyngitis",
        "definition": "Sudden sore throat caused by infection."
    },
    {
        "type": "Disease",
        "term": "Acute tonsillitis",
        "definition": "Swelling and infection of the two small glands at the back of the throat."
    },
    {
        "type": "Disease",
        "term": "Acute laryngitis and tracheitis",
        "definition": "Infection or swelling of the voice box and breathing tube."
    },
    {
        "type": "Disease",
        "term": "Acute obstructive laryngitis and epiglottitis",
        "definition": "Swelling in the throat that makes breathing difficult."
    },
    {
        "type": "Disease",
        "term": "Influenza",
        "definition": "Flu that causes fever, cough, body pain and weakness."
    },
    {
        "type": "Disease",
        "term": "Viral pneumonia",
        "definition": "Lung infection caused by a virus."
    },
    {
        "type": "Disease",
        "term": "Bacterial pneumonia",
        "definition": "Lung infection caused by bacteria, making breathing difficult."
    },
    {
        "type": "Disease",
        "term": "Infectious pneumonia",
        "definition": "Lung infection caused by harmful germs."
    },
    {
        "type": "Disease",
        "term": "Pneumonia",
        "definition": "Infection that causes the lungs to fill with fluid or pus."
    },
    {
        "type": "Disease",
        "term": "Acute bronchitis",
        "definition": "Short-term swelling of the breathing tubes, causing cough."
    },
    {
        "type": "Disease",
        "term": "Acute bronchiolitis",
        "definition": "Infection of the tiny breathing tubes in the lungs, mainly affecting babies."
    },
    {
        "type": "Disease",
        "term": "Acute lower respiratory infection",
        "definition": "Sudden infection in the lungs or lower breathing tubes."
    },
    {
        "type": "Disease",
        "term": "Vasomotor and allergic rhinitis",
        "definition": "Frequent sneezing, runny nose or blocked nose due to allergies or other triggers."
    },
    {
        "type": "Disease",
        "term": "Chronic rhinitis, nasopharyngitis and pharyngitis",
        "definition": "Long-lasting problems like a runny nose, blocked nose and sore throat."
    },
    {
        "type": "Disease",
        "term": "Chronic sinusitis",
        "definition": "Long-lasting swelling and blockage in the spaces around the nose."
    },
    {
        "type": "Disease",
        "term": "Nasal polyp",
        "definition": "Soft, painless growth inside the nose that can block breathing."
    },
    {
        "type": "Disease",
        "term": "Chronic diseases of tonsils and adenoids",
        "definition": "Repeated or long-lasting swelling and infection of the tonsils and adenoids."
    },
    {
        "type": "Disease",
        "term": "Peritonsillar abscess",
        "definition": "Collection of pus near the tonsils that causes severe throat pain."
    },
    {
        "type": "Disease",
        "term": "Chronic laryngitis and laryngotracheitis",
        "definition": "Long-lasting swelling of the voice box and breathing tube."
    },
    {
        "type": "Disease",
        "term": "Bronchitis",
        "definition": "Swelling of the breathing tubes that causes coughing and mucus."
    },
    {
        "type": "Disease",
        "term": "Chronic bronchitis",
        "definition": "Long-term cough with mucus due to swollen breathing tubes."
    },
    {
        "type": "Disease",
        "term": "Emphysema",
        "definition": "Damage to the air sacs in the lungs, making it hard to breathe."
    },
    {
        "type": "Disease",
        "term": "COPD",
        "definition": "Long-term lung disease that makes breathing difficult."
    },
    {
        "type": "Disease",
        "term": "Asthma",
        "definition": "A condition where breathing tubes become narrow, causing wheezing and difficulty breathing."
    },
    {
        "type": "Disease",
        "term": "Status asthmaticus",
        "definition": "A very severe asthma attack that does not improve with usual treatment."
    },
    {
        "type": "Disease",
        "term": "Bronchiectasis",
        "definition": "Permanent damage and widening of breathing tubes, causing repeated infections and mucus."
    },
    {
        "type": "Disease",
        "term": "Pneumoconiosis",
        "definition": "Lung damage caused by breathing in dust over many years."
    },
    {
        "type": "Disease",
        "term": "Airway disease due to specific organic dust",
        "definition": "Breathing problems caused by inhaling dust from plants, animals or other organic materials."
    },
    {
        "type": "Disease",
        "term": "Hypersensitivity pneumonitis",
        "definition": "Lung swelling caused by an allergic reaction to substances breathed in."
    },
    {
        "type": "Disease",
        "term": "Respiratory conditions due to inhalation of chemicals, gases, fumes and vapours",
        "definition": "Lung problems caused by breathing in harmful chemicals or gases."
    },
    {
        "type": "Disease",
        "term": "Pneumonitis due to solids and liquids",
        "definition": "Lung swelling caused by accidentally breathing in food, liquid or other materials."
    },
    {
        "type": "Disease",
        "term": "Respiratory conditions due to other external agents",
        "definition": "Breathing problems caused by harmful substances from outside the body."
    },
    {
        "type": "Disease",
        "term": "Adult respiratory distress syndrome",
        "definition": "A serious condition where the lungs cannot provide enough oxygen to the body."
    },
    {
        "type": "Disease",
        "term": "Pulmonary oedema",
        "definition": "Fluid collects inside the lungs, making breathing difficult."
    },
    {
        "type": "Disease",
        "term": "Pulmonary eosinophilia",
        "definition": "A lung condition where certain white blood cells build up and cause swelling."
    },
    {
        "type": "Disease",
        "term": "Abscess of lung and mediastinum",
        "definition": "A pocket of pus forms in the lung or central chest area."
    },
    {
        "type": "Disease",
        "term": "Pyothorax",
        "definition": "Pus collects in the space between the lungs and chest wall."
    },
    {
        "type": "Disease",
        "term": "Pleural effusion, not elsewhere classified",
        "definition": "Extra fluid collects around the lungs, making breathing difficult."
    },
    {
        "type": "Disease",
        "term": "Pleural effusion in conditions classified elsewhere",
        "definition": "Fluid collects around the lungs because of another disease."
    },
    {
        "type": "Disease",
        "term": "Pleural plaque",
        "definition": "Thick patches develop on the thin covering around the lungs."
    },
    {
        "type": "Disease",
        "term": "Pneumothorax",
        "definition": "Air leaks into the space around the lung, causing it to collapse."
    },
    {
        "type": "Disease",
        "term": "Postprocedural respiratory disorders",
        "definition": "Breathing problems that develop after surgery or a medical procedure."
    },
    {
        "type": "Disease",
        "term": "Respiratory failure",
        "definition": "The lungs cannot supply enough oxygen or remove enough carbon dioxide from the body."
    },
    {
        "type": "Disease",
        "term": "Acute Upper Respiratory Infection (Acute URI)",
        "definition": "Sudden infection of the nose, throat or upper breathing passages."
    },
    {
        "type": "Disease",
        "term": "Acute Bronchitis",
        "definition": "Sudden infection or swelling of the breathing tubes, causing cough."
    },
    {
        "type": "Disease",
        "term": "Community-Acquired Pneumonia (CAP)",
        "definition": "Lung infection caught outside a hospital."
    },
    {
        "type": "Disease",
        "term": "Respiratory Failure (warning signs)",
        "definition": "Signs that show a person may be struggling to breathe properly."
    },
    {
        "type": "Disease",
        "term": "Acute asthma exacerbation",
        "definition": "Sudden worsening of asthma symptoms."
    },
    {
        "type": "Disease",
        "term": "Severe acute asthma",
        "definition": "A serious asthma attack that causes major breathing difficulty."
    },
    {
        "type": "Disease",
        "term": "Life-threatening asthma exacerbation",
        "definition": "An extremely serious asthma attack that can put a person's life at risk."
    },
    {
        "type": "Disease",
        "term": "Heart failure",
        "definition": "The heart cannot pump blood properly, which can cause fluid buildup in the lungs."
    },
    {
        "type": "Disease",
        "term": "Pneumonia / Lower respiratory tract infection (LRTI)",
        "definition": "Infection affecting the lungs or lower breathing passages."
    },
    {
        "type": "Disease",
        "term": "Pulmonary embolism",
        "definition": "A blood clot blocks a blood vessel in the lungs."
    },
    {
        "type": "Disease",
        "term": "Acute asthma",
        "definition": "Sudden asthma symptoms such as wheezing, coughing and breathlessness."
    },
    {
        "type": "Disease",
        "term": "Acute exacerbation of COPD (AECOPD)",
        "definition": "Sudden worsening of breathing problems in a person with COPD."
    },
    {
        "type": "Disease",
        "term": "Acute exacerbation of COPD",
        "definition": "A sudden increase in coughing, mucus or breathing difficulty due to COPD."
    },
    {
        "type": "Disease",
        "term": "Severe exacerbation of COPD",
        "definition": "A serious worsening of COPD symptoms that may require urgent treatment."
    },
    {
        "type": "Disease",
        "term": "COPD exacerbation with red-flag features",
        "definition": "Worsening COPD with dangerous symptoms that need immediate medical attention."
    },
    {
        "type": "Disease",
        "term": "Acute respiratory infection (general presentation)",
        "definition": "Sudden infection affecting any part of the breathing system."
    },
    {
        "type": "Disease",
        "term": "Acute upper respiratory infection (respiratory catarrh)",
        "definition": "Common cold-like infection causing a runny nose, sneezing and mucus buildup."
    },
    {
        "type": "Disease",
        "term": "Community-acquired pneumonia (CAP)",
        "definition": "Lung infection that develops outside a hospital."
    },
    {
        "type": "Symptom",
        "term": "Wheezing",
        "definition": "a whistling sound during breathing caused by narrowed, inflamed airways"
    },
    {
        "type": "Symptom",
        "term": "Fatigue",
        "definition": "tiredness from disrupted sleep and the extra effort needed to breathe"
    },
    {
        "type": "Symptom",
        "term": "Chronic cough",
        "definition": "long-term cough from ongoing airway irritation and inflammation"
    },
    {
        "type": "Symptom",
        "term": "Sore throat",
        "definition": "throat inflammation from viral infection of the upper respiratory tract"
    },
    {
        "type": "Symptom",
        "term": "Clubbing",
        "definition": "enlargement of fingertips/nails linked to chronic low blood oxygen"
    },
    {
        "type": "Symptom",
        "term": "Lightheadedness",
        "definition": "reduced oxygen delivery can cause dizziness or faintness"
    },
    {
        "type": "Symptom",
        "term": "Nasal congestion",
        "definition": "swelling of nasal tissues blocking airflow"
    },
    {
        "type": "Symptom",
        "term": "Postnasal drip",
        "definition": "mucus draining down the throat, causing throat irritation or cough"
    },
    {
        "type": "Symptom",
        "term": "Facial pressure",
        "definition": "a feeling of fullness/pain from inflamed, swollen sinus cavities"
    },
    {
        "type": "Symptom",
        "term": "Thick nasal discharge",
        "definition": "mucus buildup from sinus inflammation or infection"
    },
    {
        "type": "Symptom",
        "term": "Reduced smell",
        "definition": "impaired sense of smell from blocked, inflamed nasal passages"
    },
    {
        "type": "Symptom",
        "term": "Hoarse voice",
        "definition": "a raspy or weak voice from inflamed vocal cords"
    },
    {
        "type": "Symptom",
        "term": "Swollen lymph nodes",
        "definition": "enlarged glands in the neck as the immune system responds to infection"
    },
    {
        "type": "Symptom",
        "term": "Swollen tonsils",
        "definition": "enlarged, often red or white-coated tonsils from infection"
    },
    {
        "type": "Symptom",
        "term": "Drooling",
        "definition": "difficulty swallowing saliva due to severe throat swelling"
    },
    {
        "type": "Symptom",
        "term": "Barking cough",
        "definition": "a distinctive, seal-like cough from swelling of the upper airway (larynx/trachea)"
    },
    {
        "type": "Symptom",
        "term": "Whooping sound",
        "definition": "a sharp inhale sound after coughing fits, from a narrowed airway"
    },
    {
        "type": "Symptom",
        "term": "Diarrhea",
        "definition": "having loose, watery bowel movements three or more times a day"
    },
    {
        "type": "Symptom",
        "term": "Frothy sputum",
        "definition": "a bubbly or foamy mucus coughed up from the lungs that often signals excess fluid"
    },
    {
        "type": "Symptom",
        "term": "Reduced exercise tolerance",
        "definition": "inability to sustain activity as lung capacity declines"
    },
    {
        "type": "Symptom",
        "term": "Pale skin",
        "definition": "an unusual loss of color or lightness in your skin"
    },
    {
        "type": "Symptom",
        "term": "Neck extension",
        "definition": "the movement of bending your neck backward so that your face looks up toward the sky or ceiling."
    },
    {
        "type": "Symptom",
        "term": "Rash",
        "definition": "an area of small red spots that appear on your skin"
    },
    {
        "type": "Symptom",
        "term": "abdominal pain",
        "definition": "belly pain"
    },
    {
        "type": "Symptom",
        "term": "Reduced voice projection",
        "definition": "speaking less loudly or with less vocal strength"
    },
    {
        "type": "Symptom",
        "term": "Witnessed breathing pauses",
        "definition": "someone notices that a person stops breathing for a short"
    },
    {
        "type": "Symptom",
        "term": "Night choking",
        "definition": "having difficulty breathing while sleeping at night"
    },
    {
        "type": "Symptom",
        "term": "Palpitations",
        "definition": "Feeling your heart beating unusually fast or hard."
    },
    {
        "type": "Symptom",
        "term": "Fine lung crackles",
        "definition": "tiny crackling sound heard in the lungs during breathing"
    },
    {
        "type": "Symptom",
        "term": "Hypoxemia",
        "definition": "having low level of oxygen in the blood"
    },
    {
        "type": "Symptom",
        "term": "Exertional hypoxemia",
        "definition": "oxygen level in blood becomes low during physical activity or excercise"
    },
    {
        "type": "Symptom",
        "term": "Bibasilar fine crackles",
        "definition": "tiny crackling sound heard at the lower parts of both lungs when breathing"
    },
    {
        "type": "Symptom",
        "term": "Sputum",
        "definition": "mucus that comes out when a person coughs"
    },
    {
        "type": "Symptom",
        "term": "Persistent cough",
        "definition": "cough that lasts more than 8 weeks"
    },
    {
        "type": "Symptom",
        "term": "Orthopnea",
        "definition": "abnormal reduction in breathing efficiency when lying flat"
    },
    {
        "type": "Symptom",
        "term": "Inspiratory stridor",
        "definition": "harsh,high pitched sound heard during inhalation"
    }
];

// Fast normalized lookup dictionary for glossary definitions
const GLOSSARY_LOOKUP = {};
GLOSSARY_DATA.forEach(item => {
    GLOSSARY_LOOKUP[item.term.toLowerCase()] = item.definition;
});

// 28 Canonical Respiratory Symptoms
const ALL_SYMPTOMS = [
    "abdominal pain",
    "bluish skin or cyanosis",
    "chest pain",
    "chest tightness",
    "chills",
    "cough",
    "coughing up blood",
    "difficulty sleeping",
    "dizziness",
    "fatigue",
    "fever",
    "headache",
    "hoarseness",
    "joint pain",
    "loss of appetite",
    "mucus or sputum",
    "muscle pain",
    "nasal congestion",
    "nausea or vomiting",
    "night sweats",
    "rapid breathing",
    "runny nose",
    "shortness of breath",
    "sneezing",
    "sore throat",
    "swelling",
    "weight loss",
    "wheezing"
];

// Categorized Symptom Groups
const SYMPTOM_CATEGORIES = {
    "lower": [
        "shortness of breath",
        "cough",
        "wheezing",
        "chest pain",
        "chest tightness",
        "mucus or sputum",
        "coughing up blood",
        "rapid breathing"
    ],
    "upper": [
        "runny nose",
        "nasal congestion",
        "sore throat",
        "sneezing",
        "hoarseness"
    ],
    "systemic": [
        "fever",
        "chills",
        "night sweats",
        "fatigue",
        "loss of appetite",
        "weight loss",
        "muscle pain",
        "joint pain",
        "headache"
    ],
    "secondary": [
        "bluish skin or cyanosis",
        "dizziness",
        "swelling",
        "difficulty sleeping",
        "nausea or vomiting",
        "abdominal pain"
    ]
};

// Medical disclaimer
const MEDICAL_DISCLAIMER = `
⚠️ MEDICAL DISCLAIMER: This AI analysis is for informational and educational purposes only.
It does not constitute medical advice, diagnosis, or treatment.
Always consult a qualified pulmonologist or healthcare professional for evaluation and treatment of any respiratory condition.
`;

// Safe fallback for low-confidence or non-specific symptom combinations
const RESPIRATORY_FALLBACK = {
    description: "The symptom combination entered does not match a single distinct respiratory disease profile with high certainty. Multiple conditions across the 82 respiratory profiles share overlapping clinical features.",
    symptoms: ['cough', 'shortness of breath', 'fever', 'fatigue'],
    care: "If you are experiencing persistent respiratory symptoms such as cough, breathlessness, chest tightness, or fever, please seek direct clinical evaluation from a pulmonologist or primary care physician. Do not self-medicate.",
    warnings: [
        "Severe difficulty breathing or inability to speak full sentences",
        "Oxygen saturation (SpO₂) falling below 92% on a pulse oximeter",
        "Cyanosis: bluish or grayish discoloration of the lips, face, or fingertips",
        "Coughing up fresh blood or substantial blood clots (hemoptysis)",
        "Acute confusion, extreme lethargy, or collapse"
    ]
};

// Comprehensive Clinical Database for all 82 Respiratory Conditions
const DISEASE_DETAILS = {
    "Acute Bronchiolitis": {
        "description": "An acute viral lower respiratory tract infection causing inflammation of the small airways (bronchioles), most common in infants and young children, primarily caused by RSV.",
        "symptoms": ["cough", "wheezing", "rapid breathing", "shortness of breath", "fever", "runny nose"],
        "care": ["Supportive care with fluids and rest", "Nasal suctioning for congestion", "Humidified oxygen if needed", "Monitor for respiratory distress", "Hospitalization for severe cases"],
        "warnings": ["Breathing rate >60/min", "Severe chest retractions", "Cyanosis or blue discoloration", "Inability to feed", "Apnea episodes"]
    },
    "Acute Bronchitis": {
        "description": "Acute inflammation of the bronchial tubes, usually caused by viral infections. Characterized by cough that may last 1-3 weeks, often following an upper respiratory infection.",
        "symptoms": ["cough", "sputum production", "chest pain", "fatigue", "mild fever", "sore throat"],
        "care": ["Rest and adequate hydration", "Over-the-counter cough suppressants", "Honey for cough relief (adults)", "Avoid irritants and smoke", "Antibiotics only if bacterial"],
        "warnings": ["Cough lasting >3 weeks", "High fever >38.5°C", "Blood in sputum", "Severe shortness of breath", "Recurrent episodes"]
    },
    "Acute Exacerbation of COPD": {
        "description": "A sudden worsening of COPD symptoms beyond normal day-to-day variation, often triggered by respiratory infections or environmental pollutants, requiring urgent medical management.",
        "symptoms": ["worsening shortness of breath", "increased cough", "change in sputum", "wheezing", "chest tightness", "fatigue"],
        "care": ["Short-acting bronchodilators", "Systemic corticosteroids", "Antibiotics if bacterial infection suspected", "Supplemental oxygen", "Non-invasive ventilation if severe"],
        "warnings": ["Severe breathlessness at rest", "Confusion or drowsiness", "Cyanosis", "Peripheral edema", "Failure to respond to treatment"]
    },
    "Acute Laryngotracheitis": {
        "description": "Acute inflammation of the larynx and trachea, commonly caused by viral infections. Presents with hoarseness, barking cough, and sometimes stridor.",
        "symptoms": ["hoarseness", "barking cough", "stridor", "sore throat", "fever", "difficulty breathing"],
        "care": ["Cool mist humidifier", "Corticosteroids (dexamethasone)", "Nebulized epinephrine for severe cases", "Adequate fluid intake", "Voice rest"],
        "warnings": ["Stridor at rest", "Severe respiratory distress", "Drooling or inability to swallow", "High fever >39°C", "Cyanosis"]
    },
    "Acute Lower Respiratory Infection": {
        "description": "Infection affecting the airways below the voice box, including bronchitis and pneumonia. One of the leading causes of illness and death worldwide.",
        "symptoms": ["cough", "fever", "shortness of breath", "chest pain", "sputum production", "fatigue"],
        "care": ["Appropriate antibiotics if bacterial", "Supportive care with rest and fluids", "Antipyretics for fever", "Oxygen therapy if hypoxic", "Monitor for complications"],
        "warnings": ["Persistent high fever", "Worsening shortness of breath", "Confusion or altered consciousness", "Inability to maintain hydration", "Chest pain worsening"]
    },
    "Acute Pharyngitis": {
        "description": "Acute inflammation of the pharynx (throat), commonly caused by viral or bacterial infections. Group A Streptococcus is the most important bacterial cause requiring antibiotics.",
        "symptoms": ["sore throat", "fever", "headache", "swollen lymph nodes", "difficulty swallowing", "fatigue"],
        "care": ["Warm salt water gargles", "Analgesics for pain relief", "Antibiotics if streptococcal", "Adequate hydration", "Soft diet"],
        "warnings": ["Inability to swallow", "Drooling", "Muffled voice suggesting abscess", "Severe neck swelling", "Breathing difficulty"]
    },
    "Acute Respiratory Distress Syndrome (ARDS)": {
        "description": "A severe, life-threatening condition where fluid leaks into the lungs, making breathing extremely difficult. Often occurs in critically ill patients and requires intensive care.",
        "symptoms": ["severe shortness of breath", "rapid breathing", "low oxygen levels", "cyanosis", "fatigue", "confusion"],
        "care": ["Mechanical ventilation with lung-protective strategy", "Prone positioning", "Conservative fluid management", "Treat underlying cause", "ICU monitoring"],
        "warnings": ["This is a medical emergency", "Rapidly worsening oxygen levels", "Multi-organ failure risk", "High mortality rate without treatment", "Requires immediate ICU care"]
    },
    "Acute Respiratory Infection": {
        "description": "A general term for infections affecting the respiratory tract, including both upper and lower respiratory infections. Extremely common and usually self-limiting.",
        "symptoms": ["cough", "fever", "sore throat", "runny nose", "headache", "fatigue"],
        "care": ["Rest and adequate hydration", "Antipyretics for fever", "Over-the-counter symptom relief", "Hand hygiene to prevent spread", "Seek medical care if worsening"],
        "warnings": ["High fever >39°C lasting >3 days", "Difficulty breathing", "Chest pain", "Symptoms worsening after initial improvement", "Dehydration"]
    },
    "Acute Sinusitis": {
        "description": "Inflammation of the paranasal sinuses lasting less than 4 weeks, usually following a viral upper respiratory infection. May develop secondary bacterial infection.",
        "symptoms": ["nasal congestion", "facial pain", "headache", "runny nose", "cough", "fever"],
        "care": ["Saline nasal irrigation", "Nasal decongestants (short-term)", "Intranasal corticosteroids", "Analgesics for pain", "Antibiotics if >10 days or severe"],
        "warnings": ["Severe headache unresponsive to medication", "Visual changes", "Swelling around eyes", "High fever", "Symptoms lasting >10 days without improvement"]
    },
    "Acute Tonsillitis": {
        "description": "Acute inflammation of the palatine tonsils, usually caused by viral or bacterial infection. Streptococcal tonsillitis requires antibiotic treatment to prevent complications.",
        "symptoms": ["sore throat", "fever", "swollen lymph nodes", "difficulty swallowing", "headache", "fatigue"],
        "care": ["Warm fluids and soft foods", "Analgesics and antipyretics", "Antibiotics if bacterial (penicillin)", "Salt water gargles", "Adequate rest"],
        "warnings": ["Peritonsillar abscess (quinsy)", "Inability to swallow fluids", "Difficulty breathing", "Persistent high fever despite treatment", "Recurrent episodes (>5/year)"]
    },
    "Acute Upper Respiratory Infection (URI)": {
        "description": "Infection of the upper respiratory tract including nose, sinuses, pharynx, and larynx. The most common infectious disease worldwide, usually viral and self-limiting.",
        "symptoms": ["runny nose", "sore throat", "cough", "sneezing", "nasal congestion", "headache"],
        "care": ["Symptomatic treatment", "Rest and hydration", "Over-the-counter decongestants", "Honey for cough (adults)", "Hand hygiene"],
        "warnings": ["Symptoms lasting >10 days", "High fever >39°C", "Severe facial pain", "Difficulty breathing", "Earache"]
    },
    "Allergic Rhinitis": {
        "description": "Inflammation of the nasal passages caused by an allergic response to airborne allergens such as pollen, dust mites, pet dander, or mold.",
        "symptoms": ["sneezing", "runny nose", "nasal congestion", "itchy eyes", "headache", "fatigue"],
        "care": ["Allergen avoidance", "Intranasal corticosteroids", "Antihistamines", "Nasal saline irrigation", "Immunotherapy for severe cases"],
        "warnings": ["Development of asthma symptoms", "Chronic sinusitis", "Sleep disturbance affecting daily life", "Ear infections", "Nasal polyps development"]
    },
    "Asbestosis": {
        "description": "A chronic lung disease caused by inhaling asbestos fibers, leading to progressive scarring (fibrosis) of lung tissue. Develops after prolonged occupational exposure.",
        "symptoms": ["shortness of breath", "persistent cough", "chest pain", "finger clubbing", "fatigue", "weight loss"],
        "care": ["No cure; supportive treatment", "Supplemental oxygen", "Pulmonary rehabilitation", "Smoking cessation essential", "Regular monitoring for mesothelioma"],
        "warnings": ["Progressive worsening of breathlessness", "Development of pleural effusion", "Risk of mesothelioma", "Respiratory failure", "Heart failure from chronic lung disease"]
    },
    "Aspergillosis": {
        "description": "A group of diseases caused by Aspergillus fungi, ranging from allergic reactions to invasive infection. Risk increases in immunocompromised patients.",
        "symptoms": ["cough", "hemoptysis", "shortness of breath", "fever", "chest pain", "wheezing"],
        "care": ["Antifungal therapy (voriconazole, itraconazole)", "Surgical removal if localized", "Corticosteroids for allergic forms", "Treat underlying immunosuppression", "Regular monitoring"],
        "warnings": ["Massive hemoptysis", "Invasive disease in immunocompromised", "Spread to brain or other organs", "Treatment resistance", "Progressive respiratory failure"]
    },
    "Aspiration Pneumonitis": {
        "description": "Lung inflammation resulting from inhalation of foreign material (food, liquid, vomit) into the lower airways. Can lead to bacterial pneumonia if not treated.",
        "symptoms": ["cough", "shortness of breath", "fever", "chest pain", "wheezing", "sputum production"],
        "care": ["Airway suctioning", "Supplemental oxygen", "Antibiotics if secondary infection", "Positioning (elevate head of bed)", "Speech therapy for swallowing assessment"],
        "warnings": ["Acute respiratory distress", "Development of lung abscess", "Recurrent aspiration events", "Sepsis", "Respiratory failure"]
    },
    "Asthma": {
        "description": "A chronic inflammatory disease of the airways causing recurrent episodes of wheezing, breathlessness, chest tightness, and cough. Affects over 300 million people worldwide.",
        "symptoms": ["wheezing", "shortness of breath", "cough", "chest pain", "fatigue", "sputum production"],
        "care": ["Inhaled corticosteroids (controller)", "Short-acting beta-agonists (reliever)", "Allergen and trigger avoidance", "Asthma action plan", "Regular monitoring with peak flow"],
        "warnings": ["Severe attack not responding to rescue inhaler", "Difficulty speaking in full sentences", "Blue lips or fingernails", "Peak flow <50% personal best", "Requiring rescue inhaler >3 times/week"]
    },
    "Asthma-COPD Overlap Syndrome": {
        "description": "A clinical phenotype where features of both asthma and COPD coexist. Patients experience persistent airflow limitation with features of both conditions.",
        "symptoms": ["wheezing", "shortness of breath", "cough", "sputum production", "chest tightness", "fatigue"],
        "care": ["Inhaled corticosteroid + long-acting bronchodilator", "Smoking cessation", "Pulmonary rehabilitation", "Regular spirometry monitoring", "Influenza and pneumococcal vaccination"],
        "warnings": ["Frequent exacerbations", "Rapidly declining lung function", "Severe breathlessness", "Hospitalization for respiratory failure", "Poor response to single therapy"]
    },
    "Bacterial Pneumonia": {
        "description": "Lung infection caused by bacteria, most commonly Streptococcus pneumoniae. Can range from mild to life-threatening, especially in elderly and immunocompromised patients.",
        "symptoms": ["cough", "fever", "chest pain", "shortness of breath", "sputum production", "chills"],
        "care": ["Antibiotic therapy (empiric then targeted)", "Adequate hydration", "Antipyretics", "Supplemental oxygen if needed", "Hospitalization for severe cases"],
        "warnings": ["Sepsis or septic shock", "Pleural effusion or empyema", "Lung abscess", "Multi-organ failure", "No improvement after 48-72 hours of antibiotics"]
    },
    "Bronchiectasis": {
        "description": "Chronic condition involving permanent dilation and scarring of the bronchial tubes, leading to mucus buildup and recurrent infections. Often a result of prior lung damage.",
        "symptoms": ["chronic cough", "sputum production", "hemoptysis", "shortness of breath", "wheezing", "fatigue"],
        "care": ["Airway clearance techniques", "Long-term antibiotics if frequent infections", "Bronchodilators", "Pulmonary rehabilitation", "Treat underlying cause"],
        "warnings": ["Massive hemoptysis", "Recurrent pneumonia", "Progressive respiratory failure", "Mycobacterial colonization", "Cor pulmonale"]
    },
    "Bronchiolitis": {
        "description": "Inflammation and swelling of the bronchioles (smallest airways), usually caused by viral infection. Most common in children under 2 years of age.",
        "symptoms": ["cough", "wheezing", "shortness of breath", "runny nose", "fever", "fatigue"],
        "care": ["Supportive care with hydration", "Nasal suctioning", "Supplemental oxygen if needed", "Monitor feeding and hydration", "Avoid unnecessary medications"],
        "warnings": ["Respiratory rate >60/min", "Oxygen saturation <92%", "Dehydration", "Apnea episodes (especially in premature infants)", "Severe chest wall retractions"]
    },
    "Bronchitis": {
        "description": "Inflammation of the bronchial tubes (bronchi), causing persistent cough with mucus production. Can be acute (viral) or chronic (part of COPD).",
        "symptoms": ["cough", "sputum production", "chest pain", "fatigue", "shortness of breath", "wheezing"],
        "care": ["Rest and fluids", "Over-the-counter cough medications", "Humidifier use", "Avoid smoke and irritants", "Antibiotics rarely needed"],
        "warnings": ["Cough lasting >3 weeks", "Blood in sputum", "High fever", "Recurrent episodes", "Severe shortness of breath"]
    },
    "COVID-19": {
        "description": "Infectious disease caused by SARS-CoV-2 coronavirus. Can range from asymptomatic to severe pneumonia with acute respiratory distress syndrome and multi-organ involvement.",
        "symptoms": ["cough", "fever", "shortness of breath", "fatigue", "headache", "loss of taste/smell"],
        "care": ["Isolation and rest", "Symptom management", "Antiviral therapy if eligible", "Supplemental oxygen if needed", "Prone positioning for moderate cases"],
        "warnings": ["Persistent chest pain", "Difficulty breathing", "Confusion", "Bluish lips or face", "Oxygen saturation <94%"]
    },
    "Chronic Bronchitis": {
        "description": "A type of COPD defined by productive cough lasting at least 3 months per year for 2 consecutive years. Primarily caused by cigarette smoking.",
        "symptoms": ["chronic cough", "sputum production", "shortness of breath", "wheezing", "chest pain", "fatigue"],
        "care": ["Smoking cessation (most important)", "Bronchodilators", "Inhaled corticosteroids", "Pulmonary rehabilitation", "Oxygen therapy if chronic hypoxemia"],
        "warnings": ["Acute exacerbation with increased dyspnea", "Change in sputum color/volume", "Cor pulmonale development", "Respiratory failure", "Weight loss and muscle wasting"]
    },
    "Chronic Cough": {
        "description": "A cough that persists for more than 8 weeks in adults. Common causes include postnasal drip, asthma, GERD, and ACE inhibitor use.",
        "symptoms": ["persistent cough", "sore throat", "hoarseness", "runny nose", "heartburn", "fatigue"],
        "care": ["Identify and treat underlying cause", "Trial of inhaled corticosteroids", "Acid reflux treatment", "Nasal corticosteroids for postnasal drip", "Speech pathology therapy"],
        "warnings": ["Hemoptysis", "Unexplained weight loss", "Night sweats (TB concern)", "Progressive shortness of breath", "Chest pain"]
    },
    "Chronic Diseases of Tonsils and Adenoids": {
        "description": "Chronic or recurrent inflammation of the tonsils and adenoids, common in children. May cause obstructive symptoms and recurrent infections.",
        "symptoms": ["recurrent sore throat", "snoring", "difficulty swallowing", "nasal congestion", "ear infections", "bad breath"],
        "care": ["Watchful waiting for mild cases", "Antibiotics for acute episodes", "Tonsillectomy/adenoidectomy if recurrent", "Nasal corticosteroids", "Allergy management"],
        "warnings": ["Obstructive sleep apnea", "Failure to thrive in children", "Peritonsillar abscess", "Speech/swallowing problems", "Recurrent otitis media"]
    },
    "Chronic Laryngotracheitis": {
        "description": "Chronic inflammation of the larynx and trachea, often caused by prolonged voice misuse, irritant exposure, or chronic infections like TB.",
        "symptoms": ["hoarseness", "chronic cough", "sore throat", "difficulty breathing", "stridor", "fatigue"],
        "care": ["Voice rest and speech therapy", "Treat underlying cause", "Avoid irritants", "Inhaled corticosteroids", "Laryngoscopic evaluation"],
        "warnings": ["Progressive hoarseness", "Stridor at rest", "Airway compromise", "Weight loss", "Hemoptysis"]
    },
    "Chronic Obstructive Pulmonary Disease (COPD)": {
        "description": "A progressive lung disease characterized by persistent airflow limitation due to airway and alveolar abnormalities. Usually caused by significant exposure to noxious particles or gases.",
        "symptoms": ["shortness of breath", "chronic cough", "sputum production", "wheezing", "chest tightness", "fatigue"],
        "care": ["Smoking cessation", "Bronchodilators (LAMA, LABA)", "Inhaled corticosteroids if indicated", "Pulmonary rehabilitation", "Supplemental oxygen"],
        "warnings": ["Acute exacerbation", "Cor pulmonale", "Respiratory failure", "Pneumothorax", "Severe weight loss and cachexia"]
    },
    "Chronic Rhinitis": {
        "description": "Persistent inflammation of the nasal mucosa lasting more than 12 weeks. Can be allergic, non-allergic, or mixed in origin.",
        "symptoms": ["nasal congestion", "runny nose", "sneezing", "postnasal drip", "headache", "fatigue"],
        "care": ["Intranasal corticosteroids", "Saline nasal irrigation", "Antihistamines", "Allergen avoidance", "Ipratropium nasal spray for rhinorrhea"],
        "warnings": ["Development of nasal polyps", "Chronic sinusitis", "Sleep disturbance", "Epistaxis from chronic inflammation", "Impact on quality of life"]
    },
    "Chronic Sinusitis": {
        "description": "Inflammation of the sinuses lasting 12 weeks or more despite treatment. May involve nasal polyps and significantly impacts quality of life.",
        "symptoms": ["nasal congestion", "facial pain/pressure", "runny nose", "reduced smell", "cough", "fatigue"],
        "care": ["Intranasal corticosteroids", "Saline irrigation", "Short course of systemic steroids", "Antibiotics for bacterial exacerbation", "Endoscopic sinus surgery if refractory"],
        "warnings": ["Orbital complications", "Intracranial complications", "Mucocele formation", "Fungal sinusitis", "Development of nasal polyps"]
    },
    "Common Cold": {
        "description": "A viral upper respiratory tract infection caused most commonly by rhinoviruses. The most frequent human illness, usually self-limiting in 7-10 days.",
        "symptoms": ["runny nose", "sneezing", "sore throat", "cough", "nasal congestion", "headache"],
        "care": ["Rest and hydration", "Over-the-counter symptom relief", "Warm fluids", "Saline nasal drops", "Hand hygiene to prevent spread"],
        "warnings": ["Symptoms lasting >10 days", "High fever >39°C", "Severe headache", "Shortness of breath", "Ear pain"]
    },
    "Community-Acquired Pneumonia": {
        "description": "Pneumonia acquired outside of hospital or healthcare settings. Most commonly caused by Streptococcus pneumoniae, with severity ranging from mild to life-threatening.",
        "symptoms": ["cough", "fever", "chest pain", "shortness of breath", "sputum production", "chills"],
        "care": ["Appropriate antibiotic therapy", "Severity assessment (CURB-65 or PSI)", "Adequate hydration", "Supplemental oxygen if needed", "Follow-up chest X-ray"],
        "warnings": ["Sepsis", "Respiratory failure", "Pleural effusion/empyema", "Multilobar involvement", "No improvement after 72 hours of antibiotics"]
    },
    "Croup": {
        "description": "A common childhood respiratory illness causing swelling around the vocal cords, characterized by a distinctive barking cough, stridor, and hoarseness. Usually viral (parainfluenza).",
        "symptoms": ["barking cough", "stridor", "hoarseness", "fever", "runny nose", "difficulty breathing"],
        "care": ["Single dose of dexamethasone", "Cool mist exposure", "Nebulized epinephrine for severe cases", "Keep child calm", "Humidified air"],
        "warnings": ["Stridor at rest", "Severe chest retractions", "Cyanosis", "Drooling (may indicate epiglottitis)", "Extreme anxiety or agitation"]
    },
    "Cystic Fibrosis": {
        "description": "An inherited genetic disorder affecting the lungs and digestive system. Causes thick, sticky mucus production leading to chronic lung infections and progressive lung damage.",
        "symptoms": ["chronic cough", "thick sputum", "shortness of breath", "wheezing", "recurrent infections", "poor weight gain"],
        "care": ["Airway clearance therapy", "Inhaled mucolytics (dornase alfa)", "CFTR modulator therapy", "Aggressive antibiotic treatment", "Nutritional support and pancreatic enzymes"],
        "warnings": ["Massive hemoptysis", "Pneumothorax", "Respiratory failure", "Liver disease", "CFRD (CF-related diabetes)"]
    },
    "Emphysema": {
        "description": "A type of COPD where the air sacs (alveoli) are damaged and enlarged, reducing the surface area for gas exchange. Primarily caused by smoking.",
        "symptoms": ["shortness of breath", "chronic cough", "wheezing", "chest tightness", "fatigue", "weight loss"],
        "care": ["Smoking cessation", "Bronchodilators", "Pulmonary rehabilitation", "Supplemental oxygen", "Lung volume reduction surgery in selected cases"],
        "warnings": ["Giant bullae at risk of rupture", "Pneumothorax", "Respiratory failure", "Pulmonary hypertension", "Severe deconditioning"]
    },
    "Empyema": {
        "description": "Collection of pus in the pleural space (between the lung and chest wall), usually as a complication of pneumonia. Requires drainage and antibiotic treatment.",
        "symptoms": ["fever", "chest pain", "shortness of breath", "cough", "night sweats", "weight loss"],
        "care": ["Antibiotic therapy", "Pleural drainage (chest tube)", "VATS (video-assisted thoracoscopic surgery)", "Intrapleural fibrinolytics", "Nutritional support"],
        "warnings": ["Sepsis", "Bronchopleural fistula", "Trapped lung", "Multi-organ failure", "Persistent infection despite drainage"]
    },
    "Environmental Respiratory Disease": {
        "description": "Respiratory conditions caused by exposure to environmental agents including chemicals, gases, fumes, and vapours in occupational or environmental settings.",
        "symptoms": ["cough", "shortness of breath", "wheezing", "chest tightness", "sore throat", "headache"],
        "care": ["Remove from exposure", "Supplemental oxygen", "Bronchodilators", "Corticosteroids for inflammation", "Occupational health assessment"],
        "warnings": ["Acute chemical pneumonitis", "Pulmonary edema", "Long-term fibrosis risk", "Reactive airways dysfunction", "Cancer risk with certain exposures"]
    },
    "Epiglottitis": {
        "description": "A potentially life-threatening inflammation of the epiglottis that can rapidly cause airway obstruction. Medical emergency requiring immediate intervention.",
        "symptoms": ["severe sore throat", "difficulty swallowing", "drooling", "muffled voice", "fever", "stridor"],
        "care": ["Secure airway immediately", "IV antibiotics", "Do NOT examine throat in children (risk of laryngospasm)", "ICU monitoring", "Corticosteroids"],
        "warnings": ["MEDICAL EMERGENCY - airway obstruction", "Rapid progression to complete obstruction", "Tripod positioning (leaning forward)", "Do not lay patient flat", "Immediate ENT/anesthesia consultation"]
    },
    "Goodpasture Syndrome": {
        "description": "A rare autoimmune disease where antibodies attack the lungs and kidneys, causing pulmonary hemorrhage and glomerulonephritis. Requires urgent treatment.",
        "symptoms": ["hemoptysis", "shortness of breath", "cough", "fatigue", "chest pain", "blood in urine"],
        "care": ["Plasmapheresis", "Immunosuppressive therapy", "Corticosteroids", "Dialysis if kidney failure", "Smoking cessation"],
        "warnings": ["Massive pulmonary hemorrhage", "Rapid kidney failure", "Respiratory failure", "Requires urgent specialist care", "High mortality without treatment"]
    },
    "Hemothorax": {
        "description": "Collection of blood in the pleural space, usually resulting from trauma, malignancy, or complications of thoracic procedures. Can be life-threatening.",
        "symptoms": ["chest pain", "shortness of breath", "rapid breathing", "decreased breath sounds", "dizziness", "fatigue"],
        "care": ["Chest tube drainage", "Volume resuscitation", "Blood transfusion if significant", "Surgical intervention if ongoing bleeding", "Monitor for complications"],
        "warnings": ["Hemorrhagic shock", "Tension hemothorax", "Empyema development", "Clotted hemothorax requiring surgery", "Massive blood loss"]
    },
    "Histoplasmosis": {
        "description": "A fungal infection caused by Histoplasma capsulatum, found in soil contaminated with bird or bat droppings. Most infections are asymptomatic; can be severe in immunocompromised.",
        "symptoms": ["fever", "cough", "fatigue", "chest pain", "headache", "muscle pain"],
        "care": ["Mild cases: observation only", "Itraconazole for moderate disease", "Amphotericin B for severe disease", "Monitor for dissemination", "Long-term suppressive therapy if immunocompromised"],
        "warnings": ["Disseminated disease in immunocompromised", "Mediastinal fibrosis", "Progressive disseminated histoplasmosis", "CNS involvement", "Adrenal insufficiency"]
    },
    "Hypersensitivity Pneumonitis": {
        "description": "An inflammatory lung disease caused by immune-mediated reaction to inhaled organic antigens (mold, bird proteins, chemicals). Can be acute, subacute, or chronic.",
        "symptoms": ["cough", "shortness of breath", "fever", "chills", "fatigue", "weight loss"],
        "care": ["Antigen avoidance (most important)", "Corticosteroids for acute/subacute", "Immunosuppressants for chronic", "Pulmonary rehabilitation", "Regular lung function monitoring"],
        "warnings": ["Progressive pulmonary fibrosis", "Respiratory failure", "Continued exposure worsens disease", "Irreversible lung damage", "Need for lung transplant evaluation"]
    },
    "Idiopathic Pulmonary Fibrosis": {
        "description": "A chronic, progressive lung disease of unknown cause characterized by scarring (fibrosis) of the lungs. Leads to worsening breathlessness and declining lung function.",
        "symptoms": ["progressive shortness of breath", "dry cough", "fatigue", "finger clubbing", "weight loss", "chest discomfort"],
        "care": ["Antifibrotic therapy (pirfenidone, nintedanib)", "Pulmonary rehabilitation", "Supplemental oxygen", "Lung transplant evaluation", "Palliative care for symptom management"],
        "warnings": ["Acute exacerbation with rapid decline", "Progressive respiratory failure", "Pulmonary hypertension", "Lung cancer risk", "Median survival 3-5 years from diagnosis"]
    },
    "Infectious Pneumonia": {
        "description": "Lung infection caused by various pathogens including bacteria, viruses, and fungi. One of the leading causes of death from infection worldwide.",
        "symptoms": ["cough", "fever", "shortness of breath", "chest pain", "sputum production", "fatigue"],
        "care": ["Appropriate antimicrobial therapy", "Supportive care", "Supplemental oxygen", "Adequate hydration", "Follow-up imaging"],
        "warnings": ["Sepsis", "Respiratory failure", "Pleural complications", "Lung abscess", "Multi-organ dysfunction"]
    },
    "Influenza": {
        "description": "A highly contagious viral respiratory infection caused by influenza A or B viruses. Causes annual epidemics and occasional pandemics with significant morbidity and mortality.",
        "symptoms": ["fever", "cough", "body ache", "headache", "fatigue", "sore throat", "chills", "muscle pain"],
        "care": ["Antiviral therapy (oseltamivir) within 48 hours", "Rest and hydration", "Antipyretics", "Annual vaccination for prevention", "Respiratory hygiene"],
        "warnings": ["Pneumonia (viral or secondary bacterial)", "Myocarditis", "Encephalitis", "Rhabdomyolysis", "Respiratory failure in high-risk groups"]
    },
    "Inhalation Injury": {
        "description": "Damage to the respiratory tract from inhaling harmful chemicals, gases, fumes, or vapours. Can cause acute airway injury, chemical pneumonitis, or chronic lung disease.",
        "symptoms": ["cough", "shortness of breath", "wheezing", "chest pain", "hoarseness", "sore throat"],
        "care": ["Remove from exposure immediately", "Supplemental oxygen (100%)", "Bronchodilators", "Intubation if airway compromise", "Monitor for delayed pulmonary edema"],
        "warnings": ["Delayed pulmonary edema (12-24 hours)", "Upper airway obstruction", "ARDS", "Chemical burns to airway", "Long-term reactive airways disease"]
    },
    "Interstitial Lung Disease": {
        "description": "A group of disorders causing progressive scarring of lung tissue between air sacs. Includes over 200 conditions affecting the lung interstitium.",
        "symptoms": ["progressive shortness of breath", "dry cough", "fatigue", "finger clubbing", "chest discomfort", "weight loss"],
        "care": ["Treat underlying cause if identified", "Corticosteroids or immunosuppressants", "Antifibrotic therapy", "Pulmonary rehabilitation", "Supplemental oxygen"],
        "warnings": ["Progressive respiratory failure", "Pulmonary hypertension", "Acute exacerbation", "Need for lung transplant", "Drug-induced ILD possible"]
    },
    "Laryngitis": {
        "description": "Inflammation of the larynx (voice box), usually caused by viral infection, voice overuse, or irritant exposure. Results in hoarseness or loss of voice.",
        "symptoms": ["hoarseness", "sore throat", "dry cough", "difficulty speaking", "throat pain", "fever"],
        "care": ["Voice rest", "Adequate hydration", "Humidified air", "Avoid irritants", "Treat underlying cause (infection, reflux)"],
        "warnings": ["Hoarseness lasting >2 weeks", "Stridor or difficulty breathing", "Complete voice loss", "Difficulty swallowing", "Suspect laryngeal cancer if persistent"]
    },
    "Legionnaires' Disease": {
        "description": "A severe form of pneumonia caused by Legionella bacteria, typically contracted by inhaling contaminated water droplets. Not spread person to person.",
        "symptoms": ["high fever", "cough", "shortness of breath", "muscle pain", "headache", "diarrhea", "confusion"],
        "care": ["Antibiotic therapy (fluoroquinolones or macrolides)", "Supportive care", "Supplemental oxygen", "ICU for severe cases", "Notify public health"],
        "warnings": ["Respiratory failure", "Septic shock", "Renal failure", "Multi-organ dysfunction", "10-15% fatality rate"]
    },
    "Lung Abscess": {
        "description": "A localized collection of pus within the lung parenchyma, usually resulting from aspiration, pneumonia, or bronchial obstruction. Contains necrotic tissue.",
        "symptoms": ["cough", "foul-smelling sputum", "fever", "night sweats", "weight loss", "chest pain"],
        "care": ["Prolonged antibiotic therapy (4-6 weeks)", "Postural drainage", "CT-guided drainage for large abscesses", "Surgical resection if refractory", "Treat underlying cause"],
        "warnings": ["Rupture into pleural space (empyema)", "Massive hemoptysis", "Sepsis", "Bronchopleural fistula", "Persistent cavity despite treatment"]
    },
    "Lung Cancer": {
        "description": "Malignant tumor originating in the lungs, primarily associated with smoking. Leading cause of cancer death worldwide. Can be non-small cell or small cell type.",
        "symptoms": ["persistent cough", "hemoptysis", "shortness of breath", "chest pain", "weight loss", "fatigue"],
        "care": ["Surgery for early-stage disease", "Chemotherapy", "Radiation therapy", "Targeted therapy/immunotherapy", "Palliative care for symptom management"],
        "warnings": ["Superior vena cava syndrome", "Spinal cord compression", "Brain metastases", "Paraneoplastic syndromes", "Massive hemoptysis"]
    },
    "Mesothelioma": {
        "description": "A rare, aggressive cancer of the mesothelial cells lining the lungs (pleura). Almost exclusively caused by asbestos exposure, with long latency period (20-50 years).",
        "symptoms": ["chest pain", "shortness of breath", "cough", "fatigue", "weight loss", "pleural effusion"],
        "care": ["Multimodal therapy (surgery, chemo, radiation)", "Pleurodesis for effusion", "Palliative care", "Clinical trials", "Immunotherapy emerging"],
        "warnings": ["Poor prognosis (median survival 12-21 months)", "Progressive respiratory failure", "Chest wall invasion", "Distant metastases", "Asbestos exposure history critical"]
    },
    "Nasal Polyp": {
        "description": "Benign growths arising from the nasal or sinus mucosa, associated with chronic inflammation. Can cause nasal obstruction, reduced smell, and chronic sinusitis.",
        "symptoms": ["nasal congestion", "reduced smell", "runny nose", "facial pressure", "snoring", "headache"],
        "care": ["Intranasal corticosteroid sprays", "Short-course oral steroids", "Biologic therapy (dupilumab)", "Endoscopic polypectomy", "Treat underlying inflammation"],
        "warnings": ["Complete nasal obstruction", "Recurrence after surgery", "Associated with aspirin-exacerbated respiratory disease", "Secondary sinusitis", "OSA from obstruction"]
    },
    "Obesity Hypoventilation Syndrome": {
        "description": "A breathing disorder in obese individuals characterized by chronic hypoventilation (too shallow or slow breathing) during wakefulness, leading to elevated CO2 levels.",
        "symptoms": ["daytime sleepiness", "shortness of breath", "fatigue", "headache", "snoring", "cyanosis"],
        "care": ["Weight loss (most effective treatment)", "Positive airway pressure (CPAP/BiPAP)", "Supplemental oxygen if needed", "Bariatric surgery consideration", "Treat obstructive sleep apnea"],
        "warnings": ["Acute respiratory failure", "Pulmonary hypertension", "Right heart failure", "CO2 narcosis", "Sudden death risk"]
    },
    "Occupational Lung Disease": {
        "description": "Lung diseases caused by exposure to harmful substances in the workplace, including organic dusts, chemicals, and fibers. Prevention through workplace safety is critical.",
        "symptoms": ["cough", "shortness of breath", "wheezing", "chest tightness", "fatigue", "sputum production"],
        "care": ["Remove from exposure", "Bronchodilators for obstructive disease", "Corticosteroids if inflammatory", "Workers compensation evaluation", "Pulmonary rehabilitation"],
        "warnings": ["Progressive fibrosis", "Development of cancer", "Irreversible lung damage", "Continued exposure worsens prognosis", "Report to occupational health"]
    },
    "Peritonsillar Abscess": {
        "description": "A collection of pus forming behind the tonsil, usually a complication of acute tonsillitis. The most common deep space infection of the head and neck.",
        "symptoms": ["severe sore throat", "difficulty swallowing", "fever", "muffled voice", "drooling", "neck swelling"],
        "care": ["Needle aspiration or incision and drainage", "IV antibiotics", "Pain management", "IV fluids for hydration", "Tonsillectomy if recurrent"],
        "warnings": ["Airway obstruction", "Spread to parapharyngeal space", "Mediastinitis", "Internal jugular vein thrombosis", "Sepsis"]
    },
    "Pharyngitis": {
        "description": "Inflammation of the pharynx, commonly known as sore throat. Usually viral; Group A Streptococcus is the most important bacterial cause requiring treatment.",
        "symptoms": ["sore throat", "fever", "headache", "swollen lymph nodes", "difficulty swallowing", "fatigue"],
        "care": ["Warm salt water gargles", "Analgesics and antipyretics", "Antibiotics only for confirmed strep", "Adequate hydration", "Rest"],
        "warnings": ["Rheumatic fever risk (untreated strep)", "Peritonsillar abscess", "Post-streptococcal glomerulonephritis", "Airway compromise", "Inability to swallow"]
    },
    "Pleural Effusion": {
        "description": "Abnormal accumulation of fluid in the pleural space surrounding the lungs. Can be transudative or exudative, with many potential underlying causes.",
        "symptoms": ["shortness of breath", "chest pain", "cough", "reduced breath sounds", "fatigue", "fever"],
        "care": ["Treat underlying cause", "Thoracentesis for diagnosis and relief", "Chest tube for large effusions", "Pleurodesis for recurrent effusions", "Diuretics for transudative"],
        "warnings": ["Respiratory compromise from large effusion", "Empyema", "Malignant effusion", "Trapped lung", "Tension hydrothorax"]
    },
    "Pleural Plaque": {
        "description": "Benign fibrous thickening on the pleural surfaces, most commonly caused by asbestos exposure. Usually asymptomatic and found incidentally on imaging.",
        "symptoms": ["usually asymptomatic", "mild chest discomfort", "mild shortness of breath", "chest wall stiffness"],
        "care": ["No treatment needed for plaques themselves", "Regular monitoring", "Screening for mesothelioma and lung cancer", "Smoking cessation", "Asbestos exposure documentation"],
        "warnings": ["Marker of asbestos exposure", "Risk of mesothelioma", "Risk of asbestosis", "Risk of lung cancer", "Report to occupational health"]
    },
    "Pleurisy": {
        "description": "Inflammation of the pleura (membranes surrounding the lungs), causing sharp chest pain that worsens with breathing. Often accompanies other respiratory conditions.",
        "symptoms": ["sharp chest pain with breathing", "shortness of breath", "cough", "fever", "chest tenderness"],
        "care": ["Anti-inflammatory medications (NSAIDs)", "Treat underlying cause", "Pain management", "Rest", "Monitor for pleural effusion"],
        "warnings": ["Development of pleural effusion", "Pulmonary embolism mimics pleurisy", "Persistent pain >2 weeks", "Worsening breathlessness", "Hemoptysis"]
    },
    "Pneumoconiosis": {
        "description": "A group of occupational lung diseases caused by inhalation of mineral dusts. Includes asbestosis, silicosis, and coal workers' pneumoconiosis.",
        "symptoms": ["shortness of breath", "chronic cough", "chest pain", "fatigue", "finger clubbing", "weight loss"],
        "care": ["No cure; supportive treatment", "Remove from dust exposure", "Pulmonary rehabilitation", "Supplemental oxygen", "Treat complications"],
        "warnings": ["Progressive massive fibrosis", "Tuberculosis risk (silicosis)", "Lung cancer risk", "Cor pulmonale", "Respiratory failure"]
    },
    "Pneumonia": {
        "description": "Infection that inflames the air sacs in one or both lungs, which may fill with fluid or pus. Can be caused by bacteria, viruses, or fungi. A leading cause of death worldwide.",
        "symptoms": ["cough", "fever", "shortness of breath", "chest pain", "sputum production", "chills", "fatigue"],
        "care": ["Antibiotic or antiviral therapy as appropriate", "Adequate hydration and rest", "Supplemental oxygen if needed", "Antipyretics for fever", "Pneumococcal and flu vaccination for prevention"],
        "warnings": ["Sepsis or septic shock", "Respiratory failure", "Pleural effusion/empyema", "Lung abscess", "Death in severe cases (especially elderly/immunocompromised)"]
    },
    "Pneumothorax": {
        "description": "Collapse of the lung caused by air leaking into the space between the lung and chest wall. Can be spontaneous, traumatic, or iatrogenic.",
        "symptoms": ["sudden chest pain", "shortness of breath", "rapid heart rate", "fatigue", "cyanosis", "decreased breath sounds"],
        "care": ["Small: observation and supplemental oxygen", "Moderate: needle aspiration", "Large: chest tube insertion", "Surgical pleurodesis for recurrence", "Avoid diving and high altitude until resolved"],
        "warnings": ["Tension pneumothorax (medical emergency)", "Hemopneumothorax", "Bilateral pneumothorax", "Recurrence (50% within 2 years)", "Respiratory failure"]
    },
    "Postprocedural Respiratory Disorders": {
        "description": "Respiratory complications occurring after surgical or medical procedures, including atelectasis, pneumonia, bronchospasm, and respiratory failure.",
        "symptoms": ["shortness of breath", "cough", "fever", "chest pain", "low oxygen levels", "wheezing"],
        "care": ["Incentive spirometry", "Early mobilization", "Chest physiotherapy", "Supplemental oxygen", "Treat specific complication"],
        "warnings": ["Respiratory failure", "ARDS post-procedure", "Pulmonary embolism", "Aspiration pneumonia", "Bronchospasm"]
    },
    "Pulmonary Alveolar Proteinosis": {
        "description": "A rare condition where surfactant-like material accumulates in the alveoli, impairing gas exchange. Can be autoimmune, secondary, or congenital.",
        "symptoms": ["progressive shortness of breath", "cough", "fatigue", "chest pain", "weight loss", "low-grade fever"],
        "care": ["Whole lung lavage (gold standard)", "GM-CSF therapy for autoimmune form", "Treat underlying cause if secondary", "Supplemental oxygen", "Monitor for infections"],
        "warnings": ["Superinfection (Nocardia, Mycobacteria)", "Progressive respiratory failure", "Pulmonary fibrosis", "Recurrence after lavage", "Rare but potentially fatal"]
    },
    "Pulmonary Contusion": {
        "description": "Bruising of the lung tissue, usually from blunt chest trauma. Leads to alveolar hemorrhage and edema, impairing gas exchange.",
        "symptoms": ["chest pain", "shortness of breath", "cough", "hemoptysis", "rapid breathing", "cyanosis"],
        "care": ["Pain management for chest wall injury", "Supplemental oxygen", "Fluid management (avoid overload)", "Incentive spirometry", "Mechanical ventilation if severe"],
        "warnings": ["ARDS development", "Pneumonia", "Flail chest with underlying rib fractures", "Respiratory failure", "Fat embolism syndrome"]
    },
    "Pulmonary Edema": {
        "description": "Excess fluid accumulation in the lungs, either from heart failure (cardiogenic) or lung injury (non-cardiogenic). Causes severe breathing difficulty.",
        "symptoms": ["severe shortness of breath", "cough with frothy sputum", "wheezing", "chest pain", "cyanosis", "anxiety"],
        "care": ["Supplemental oxygen/non-invasive ventilation", "Diuretics (furosemide) for cardiogenic", "Vasodilators", "Treat underlying cause", "ICU monitoring"],
        "warnings": ["Acute respiratory failure", "Cardiogenic shock", "Flash pulmonary edema", "Need for intubation", "High mortality if untreated"]
    },
    "Pulmonary Embolism": {
        "description": "Blockage of a pulmonary artery by a blood clot that has traveled from the deep veins (usually legs). Can be life-threatening and requires immediate treatment.",
        "symptoms": ["sudden shortness of breath", "chest pain", "rapid heart rate", "cough", "hemoptysis", "dizziness"],
        "care": ["Anticoagulation therapy (heparin then warfarin/DOACs)", "Thrombolysis for massive PE", "Surgical embolectomy", "IVC filter if anticoagulation contraindicated", "Compression stockings"],
        "warnings": ["Massive PE causing hemodynamic collapse", "Sudden cardiac arrest", "Right ventricular failure", "Recurrent PE", "Post-PE pulmonary hypertension"]
    },
    "Pulmonary Eosinophilia": {
        "description": "A group of conditions characterized by eosinophil infiltration of the lungs. Can be drug-induced, parasitic, or idiopathic (Löffler syndrome, chronic eosinophilic pneumonia).",
        "symptoms": ["cough", "shortness of breath", "wheezing", "fever", "fatigue", "chest pain"],
        "care": ["Remove causative agent", "Corticosteroids (dramatic response)", "Anti-parasitic treatment if indicated", "Monitor eosinophil count", "Long-term low-dose steroids if recurrent"],
        "warnings": ["Cardiac involvement (eosinophilic myocarditis)", "Progressive fibrosis", "Recurrence on steroid withdrawal", "Drug-induced cause", "Association with vasculitis"]
    },
    "Pulmonary Fibrosis": {
        "description": "Scarring and thickening of lung tissue, leading to progressive and irreversible loss of lung function. Can be idiopathic or secondary to known causes.",
        "symptoms": ["progressive shortness of breath", "dry cough", "fatigue", "finger clubbing", "weight loss", "chest discomfort"],
        "care": ["Antifibrotic medications", "Supplemental oxygen", "Pulmonary rehabilitation", "Lung transplant evaluation", "Manage comorbidities"],
        "warnings": ["Acute exacerbation", "Progressive respiratory failure", "Pulmonary hypertension", "Lung cancer risk", "Limited treatment options"]
    },
    "Pulmonary Hypertension": {
        "description": "Elevated blood pressure in the pulmonary arteries, leading to right heart failure. Can be idiopathic or secondary to heart disease, lung disease, or clotting disorders.",
        "symptoms": ["shortness of breath", "fatigue", "chest pain", "dizziness", "swollen ankles", "cyanosis"],
        "care": ["Targeted pulmonary vasodilators", "Oxygen therapy", "Diuretics for fluid management", "Anticoagulation if indicated", "Lung or heart-lung transplant"],
        "warnings": ["Right heart failure", "Syncope", "Hemoptysis", "Arrhythmias", "Progressive decline despite therapy"]
    },
    "RSV Infection": {
        "description": "Respiratory Syncytial Virus infection, common in infants and young children. Leading cause of bronchiolitis and pneumonia in children under 1 year.",
        "symptoms": ["cough", "runny nose", "fever", "wheezing", "shortness of breath", "fatigue"],
        "care": ["Supportive care with hydration", "Nasal suctioning", "Supplemental oxygen if needed", "Palivizumab prophylaxis for high-risk infants", "Monitor for apnea in young infants"],
        "warnings": ["Apnea in premature infants", "Respiratory failure", "Dehydration", "Secondary bacterial infection", "Severe disease in immunocompromised"]
    },
    "Respiratory Failure": {
        "description": "A condition where the respiratory system fails to maintain adequate gas exchange. Can be Type 1 (hypoxemic) or Type 2 (hypercapnic). A medical emergency.",
        "symptoms": ["severe shortness of breath", "rapid breathing", "confusion", "cyanosis", "fatigue", "chest pain"],
        "care": ["Supplemental oxygen", "Non-invasive ventilation (NIV)", "Mechanical ventilation if needed", "Treat underlying cause", "ICU management"],
        "warnings": ["MEDICAL EMERGENCY", "Cardiac arrest risk", "Multi-organ failure", "Need for prolonged ventilation", "High mortality rate"]
    },
    "Sarcoidosis": {
        "description": "A multisystem inflammatory disease of unknown cause, characterized by formation of granulomas. Most commonly affects the lungs and lymph nodes.",
        "symptoms": ["cough", "shortness of breath", "fatigue", "chest pain", "skin lesions", "joint pain"],
        "care": ["Observation for mild disease", "Corticosteroids for symptomatic/progressive disease", "Steroid-sparing immunosuppressants", "Treat organ-specific manifestations", "Regular monitoring"],
        "warnings": ["Cardiac sarcoidosis (arrhythmias)", "Neurosarcoidosis", "Progressive pulmonary fibrosis", "Hypercalcemia", "Eye involvement (uveitis)"]
    },
    "Silicosis": {
        "description": "An occupational lung disease caused by inhalation of crystalline silica dust. Causes progressive fibrosis and increases risk of tuberculosis and lung cancer.",
        "symptoms": ["shortness of breath", "chronic cough", "fatigue", "chest pain", "weight loss", "sputum production"],
        "care": ["No cure; remove from exposure", "Supportive treatment", "TB screening and prophylaxis", "Pulmonary rehabilitation", "Lung transplant for end-stage"],
        "warnings": ["Progressive massive fibrosis", "High tuberculosis risk", "Lung cancer risk", "Autoimmune conditions", "Respiratory failure"]
    },
    "Sinusitis": {
        "description": "Inflammation of the paranasal sinuses, usually from infection. Can be acute (<4 weeks), subacute (4-12 weeks), or chronic (>12 weeks).",
        "symptoms": ["nasal congestion", "facial pain", "headache", "runny nose", "cough", "fatigue"],
        "care": ["Saline nasal irrigation", "Intranasal corticosteroids", "Decongestants (short-term)", "Antibiotics if bacterial and >10 days", "Steam inhalation"],
        "warnings": ["Orbital cellulitis", "Intracranial complications (meningitis, abscess)", "Frontal bone osteomyelitis", "Mucocele", "Cavernous sinus thrombosis"]
    },
    "Sleep Apnea": {
        "description": "A sleep disorder characterized by repeated episodes of partial or complete upper airway obstruction during sleep, causing intermittent oxygen desaturation.",
        "symptoms": ["loud snoring", "daytime sleepiness", "fatigue", "headache", "difficulty concentrating", "shortness of breath"],
        "care": ["CPAP therapy (gold standard)", "Weight loss", "Positional therapy", "Oral appliances", "Surgical options (UPPP, MMA)"],
        "warnings": ["Cardiovascular disease risk", "Hypertension", "Motor vehicle accidents from sleepiness", "Stroke risk", "Sudden cardiac death"]
    },
    "Tonsillitis": {
        "description": "Inflammation of the palatine tonsils, usually from viral or bacterial infection. Very common in children. Streptococcal tonsillitis needs antibiotic treatment.",
        "symptoms": ["sore throat", "fever", "swollen lymph nodes", "difficulty swallowing", "headache", "fatigue"],
        "care": ["Analgesics and antipyretics", "Antibiotics if streptococcal", "Warm fluids", "Salt water gargles", "Tonsillectomy if recurrent"],
        "warnings": ["Peritonsillar abscess", "Rheumatic fever", "Post-streptococcal glomerulonephritis", "Airway obstruction", "Dehydration from poor intake"]
    },
    "Tracheitis": {
        "description": "Bacterial infection of the trachea, often following a viral upper respiratory infection. Most common in young children. Can cause severe airway obstruction.",
        "symptoms": ["high fever", "barking cough", "stridor", "shortness of breath", "sore throat", "toxic appearance"],
        "care": ["IV antibiotics", "Airway management", "Endotracheal intubation if needed", "Airway suctioning", "ICU monitoring"],
        "warnings": ["Airway obstruction", "Sepsis", "Toxic shock", "Pseudomembrane formation", "Requires urgent intervention"]
    },
    "Tracheobronchomalacia": {
        "description": "A condition where the trachea and/or bronchi have weakened cartilage, causing airway collapse during breathing. Can be congenital or acquired.",
        "symptoms": ["chronic cough", "wheezing", "shortness of breath", "stridor", "recurrent infections", "difficulty clearing secretions"],
        "care": ["CPAP/BiPAP for airway support", "Airway clearance techniques", "Stent placement for severe cases", "Surgical tracheoplasty", "Treat underlying cause"],
        "warnings": ["Respiratory failure", "Recurrent pneumonia", "Exercise intolerance", "Life-threatening airway collapse", "Difficulty weaning from ventilation"]
    },
    "Tuberculosis": {
        "description": "A serious infectious disease caused by Mycobacterium tuberculosis, primarily affecting the lungs. Remains one of the top infectious disease killers globally.",
        "symptoms": ["chronic cough", "hemoptysis", "night sweats", "weight loss", "fever", "fatigue", "chest pain"],
        "care": ["Directly observed therapy (DOT)", "Standard 6-month regimen (RIPE: Rifampin, Isoniazid, Pyrazinamide, Ethambutol)", "Contact tracing", "Drug susceptibility testing", "Nutritional support"],
        "warnings": ["MDR-TB and XDR-TB", "Miliary (disseminated) TB", "TB meningitis", "Hemoptysis", "Non-adherence leads to resistance"]
    },
    "Viral Pneumonia": {
        "description": "Pneumonia caused by viral pathogens including influenza, RSV, adenovirus, and coronaviruses. Often seasonal and may predispose to secondary bacterial infection.",
        "symptoms": ["cough", "fever", "shortness of breath", "fatigue", "headache", "muscle pain"],
        "care": ["Supportive care", "Antiviral therapy if available (oseltamivir for influenza)", "Supplemental oxygen", "Adequate hydration", "Monitor for bacterial superinfection"],
        "warnings": ["ARDS", "Secondary bacterial pneumonia", "Respiratory failure", "Myocarditis", "Multi-organ dysfunction in severe cases"]
    },
    "Whooping Cough": {
        "description": "A highly contagious bacterial infection caused by Bordetella pertussis, characterized by severe coughing fits followed by a 'whooping' sound. Preventable by vaccination.",
        "symptoms": ["paroxysmal cough", "whooping sound on inspiration", "vomiting after coughing", "fatigue", "runny nose", "mild fever"],
        "care": ["Macrolide antibiotics (azithromycin)", "Supportive care", "Hospitalization for infants", "Post-exposure prophylaxis for contacts", "DTaP/Tdap vaccination"],
        "warnings": ["Apnea in young infants", "Pneumonia", "Seizures", "Encephalopathy", "Rib fractures from severe coughing"]
    }
};


// Retrieve official definition from cleaned_respiratory_glossary.csv
function getGlossaryDefinition(diseaseName) {
    if (!diseaseName || diseaseName === '__fallback__') return null;
    const dLower = diseaseName.toLowerCase().trim();

    // 1. Exact match
    if (GLOSSARY_LOOKUP[dLower]) {
        return GLOSSARY_LOOKUP[dLower];
    }

    // 2. Direct key aliases & cleanups
    const aliases = {
        'copd (chronic obstructive pulmonary disease)': 'copd',
        'chronic obstructive pulmonary disease': 'copd',
        'acute respiratory distress syndrome (ards)': 'adult respiratory distress syndrome',
        'pulmonary edema': 'pulmonary oedema',
        'laryngitis & tracheitis': 'acute laryngitis and tracheitis',
        'respiratory syncytial virus (rsv)': 'acute bronchiolitis',
        'acute lower respiratory infection': 'acute lower respiratory infection',
        'allergic rhinitis': 'vasomotor and allergic rhinitis',
        'sinusitis': 'chronic sinusitis',
        'chronic cough': 'chronic cough',
        'croup': 'acute obstructive laryngitis and epiglottitis',
        'whooping cough': 'whooping sound',
        'pulmonary embolism': 'pulmonary embolism',
        'peritonsillar abscess': 'peritonsillar abscess',
        'pleural plaque': 'pleural plaque',
        'lung abscess': 'abscess of lung and mediastinum',
        'pleural effusion': 'pleural effusion, not elsewhere classified'
    };

    if (aliases[dLower] && GLOSSARY_LOOKUP[aliases[dLower]]) {
        return GLOSSARY_LOOKUP[aliases[dLower]];
    }

    // 3. Substring matching
    for (const [term, defn] of Object.entries(GLOSSARY_LOOKUP)) {
        if (dLower.includes(term) || term.includes(dLower)) {
            return defn;
        }
    }

    return null;
}


// Accordion open/close toggles
function toggleAccordion(id) {
    const content = document.getElementById(id);
    if (!content) return;
    const allContents = document.querySelectorAll('.accordion-content');

    allContents.forEach(c => {
        if (c.id !== id) {
            c.classList.add('hidden');
            if (c.parentElement) c.parentElement.classList.remove('open');
        }
    });

    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        if (content.parentElement) content.parentElement.classList.add('open');
    } else {
        content.classList.add('hidden');
        if (content.parentElement) content.parentElement.classList.remove('open');
    }
}
window.toggleAccordion = toggleAccordion;

// Initialization
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Render accordion category grids
    for (const [catName, symList] of Object.entries(SYMPTOM_CATEGORIES)) {
        const grid = document.getElementById(`grid-${catName}`);
        if (!grid) continue;
        grid.innerHTML = "";

        symList.forEach(symptom => {
            const btn = document.createElement('button');
            btn.className = 'grid-item-symptom';
            btn.dataset.symptom = symptom;
            btn.innerText = symptom;
            btn.addEventListener('click', () => toggleSymptom(symptom));
            grid.appendChild(btn);
        });
    }

    // 2. Load model data and initialize classifier
    try {
        const response = await fetch('model_data.json');
        if (!response.ok) throw new Error("Failed to load model file");
        const modelData = await response.json();
        classifier = new SymptomClassifier(modelData);
        console.log(`Aegis Respiratory Engine initialized: ${modelData.all_diseases.length} diseases, ${modelData.all_symptoms.length} features.`);

        // Update header accuracy
        const headerStatus = document.querySelector('.status-label');
        if (headerStatus && modelData.metrics) {
            headerStatus.innerText = `Engine Online — 82 Respiratory Diseases (${modelData.metrics.top3_accuracy}% Top-3 Match)`;
        }

    } catch (e) {
        console.error("Classifier initialization error:", e);
        const stateIdle = document.getElementById('state-idle');
        if (stateIdle) {
            stateIdle.innerHTML = `
                <i class="fa-solid fa-triangle-exclamation" style="font-size: 40px; color: var(--color-error); margin-bottom: 12px;"></i>
                <h3>Model Initialization Failure</h3>
                <p>Could not load model_data.json. Please ensure <strong>py -3 train_model.py</strong> has run successfully.</p>
            `;
        }
    }

    // 3. Search input events
    const searchInput = document.getElementById('symptom-search');
    const suggestionsBox = document.getElementById('search-suggestions');

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLowerCase();
            if (!query) {
                suggestionsBox.classList.add('hidden');
                return;
            }

            const matches = ALL_SYMPTOMS.filter(sym =>
                sym.includes(query) && !activeSymptoms.includes(sym)
            );

            if (matches.length === 0) {
                suggestionsBox.innerHTML = `<div class="suggestion-item">No matching respiratory symptoms</div>`;
            } else {
                suggestionsBox.innerHTML = matches.map(sym =>
                    `<div class="suggestion-item" onclick="selectFromSuggestion('${sym}')">${sym}</div>`
                ).join('');
            }
            suggestionsBox.classList.remove('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
                suggestionsBox.classList.add('hidden');
            }
        });
    }

    // 4. Clear all button
    const clearBtn = document.getElementById('clear-all-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            activeSymptoms = [];
            updateUI();
        });
    }

    // 5. Quick tags
    document.querySelectorAll('.quick-tag').forEach(btn => {
        btn.addEventListener('click', () => {
            const sym = btn.dataset.symptom;
            if (sym) toggleSymptom(sym);
        });
    });
});

function selectFromSuggestion(symptom) {
    const searchInput = document.getElementById('symptom-search');
    const suggestionsBox = document.getElementById('search-suggestions');
    if (searchInput) searchInput.value = "";
    if (suggestionsBox) suggestionsBox.classList.add('hidden');
    addSymptom(symptom);
}
window.selectFromSuggestion = selectFromSuggestion;

function addSymptom(symptom) {
    if (!activeSymptoms.includes(symptom)) {
        activeSymptoms.push(symptom);
        updateUI();
    }
}

function removeSymptom(symptom) {
    activeSymptoms = activeSymptoms.filter(s => s !== symptom);
    updateUI();
}

function toggleSymptom(symptom) {
    if (activeSymptoms.includes(symptom)) {
        removeSymptom(symptom);
    } else {
        addSymptom(symptom);
    }
}

function updateUI() {
    const selectedTagsContainer = document.getElementById('selected-tags');
    const clearAllBtn = document.getElementById('clear-all-btn');
    const stateIdle = document.getElementById('state-idle');
    const stateLoading = document.getElementById('state-loading');
    const stateResults = document.getElementById('state-results');
    const detailsSection = document.getElementById('details-section');
    const confidenceBadge = document.getElementById('confidence-badge');

    // 1. Sync quick tags
    document.querySelectorAll('.quick-tag').forEach(btn => {
        const sym = btn.dataset.symptom;
        btn.classList.toggle('active', activeSymptoms.includes(sym));
    });

    // 2. Sync category grids
    document.querySelectorAll('.grid-item-symptom').forEach(btn => {
        const sym = btn.dataset.symptom;
        btn.classList.toggle('selected', activeSymptoms.includes(sym));
    });

    // 3. Render active tags
    if (activeSymptoms.length === 0) {
        if (selectedTagsContainer) {
            selectedTagsContainer.innerHTML = `<p class="empty-placeholder-text">No symptoms selected. Click below or search to add.</p>`;
        }
        if (clearAllBtn) clearAllBtn.classList.add('hidden');
        if (stateIdle) stateIdle.classList.remove('hidden');
        if (stateLoading) stateLoading.classList.add('hidden');
        if (stateResults) stateResults.classList.add('hidden');
        if (detailsSection) detailsSection.classList.add('hidden');
        if (confidenceBadge) confidenceBadge.classList.add('hidden');
        selectedDisease = "";
        return;
    }

    if (clearAllBtn) clearAllBtn.classList.remove('hidden');
    if (selectedTagsContainer) {
        selectedTagsContainer.innerHTML = activeSymptoms.map(sym => `
            <div class="symptom-tag">
                <span>${sym}</span>
                <i class="fa-solid fa-xmark" onclick="removeSymptom('${sym}')"></i>
            </div>
        `).join('');
    }

    // 4. Trigger Bayesian Classification
    if (stateIdle) stateIdle.classList.add('hidden');
    if (stateResults) stateResults.classList.add('hidden');
    if (detailsSection) detailsSection.classList.add('hidden');
    if (stateLoading) stateLoading.classList.remove('hidden');

    const statusTexts = [
        "Analyzing symptom combinations across 82 respiratory disease profiles...",
        "Evaluating Bernoulli prior and likelihood matrices...",
        "Ranking probability distributions for respiratory conditions..."
    ];

    let textIndex = 0;
    const loaderStatus = document.getElementById('loader-status');
    if (loaderStatus) loaderStatus.innerText = statusTexts[0];

    const textInterval = setInterval(() => {
        textIndex = (textIndex + 1) % statusTexts.length;
        if (loaderStatus) loaderStatus.innerText = statusTexts[textIndex];
    }, 150);

    setTimeout(() => {
        clearInterval(textInterval);

        if (!classifier) return;

        const predictions = classifier.predict(activeSymptoms);

        if (stateLoading) stateLoading.classList.add('hidden');
        if (stateResults) stateResults.classList.remove('hidden');

        selectedDisease = predictions[0].disease;
        const maxProb = predictions[0].probability;

        // Check for ambiguous / low confidence input
        if (maxProb < 5) {
            showConditionDetails('__fallback__');
            selectedDisease = '__fallback__';
        } else {
            showConditionDetails(selectedDisease);
        }

        // Confidence badge
        if (confidenceBadge) {
            if (maxProb > 45) {
                confidenceBadge.innerText = "High Clinical Correlation";
                confidenceBadge.style.background = "rgba(0, 230, 118, 0.15)";
                confidenceBadge.style.color = "var(--color-success)";
                confidenceBadge.style.borderColor = "rgba(0, 230, 118, 0.3)";
            } else if (maxProb > 15) {
                confidenceBadge.innerText = "Moderate Correlation";
                confidenceBadge.style.background = "rgba(255, 145, 0, 0.15)";
                confidenceBadge.style.color = "var(--color-warning)";
                confidenceBadge.style.borderColor = "rgba(255, 145, 0, 0.3)";
            } else {
                confidenceBadge.innerText = "Multiple Overlapping Conditions";
                confidenceBadge.style.background = "rgba(255, 61, 0, 0.15)";
                confidenceBadge.style.color = "var(--color-error)";
                confidenceBadge.style.borderColor = "rgba(255, 61, 0, 0.3)";
            }
            confidenceBadge.classList.remove('hidden');
        }

        // Render top 5 predictions
        const predictionsList = document.getElementById('predictions-list');
        const topPredictions = predictions.slice(0, 5);

        if (predictionsList) {
            predictionsList.innerHTML = topPredictions.map((pred, index) => {
                const isSelected = pred.disease === selectedDisease;
                const details = DISEASE_DETAILS[pred.disease];
                const matchedCount = details ? details.symptoms.filter(s => activeSymptoms.includes(s)).length : 0;
                const totalCount = details ? details.symptoms.length : 0;
                const escapedDisease = pred.disease.replace(/'/g, "\\'").replace(/"/g, '&quot;');
                return `
                    <div class="prediction-card ${isSelected ? 'selected' : ''}" onclick="selectPredictionCard('${escapedDisease}')" id="pred-${pred.disease.replace(/[^a-zA-Z0-9]/g, '-')}">
                        <div class="pred-info">
                            <h4>${index + 1}. ${pred.disease}</h4>
                            <span class="pred-match-ratio">${matchedCount} of ${totalCount} characteristic symptoms selected</span>
                        </div>
                        <div class="pred-bar-container">
                            <span class="pred-prob-label">${pred.probability}% Match</span>
                            <div class="pred-bar">
                                <div class="pred-bar-fill" style="width: ${Math.min(100, Math.max(4, pred.probability))}%"></div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        if (detailsSection) detailsSection.classList.remove('hidden');
    }, 400);
}

function selectPredictionCard(disease) {
    selectedDisease = disease;

    document.querySelectorAll('.prediction-card').forEach(card => card.classList.remove('selected'));

    const safeId = `pred-${disease.replace(/[^a-zA-Z0-9]/g, '-')}`;
    const cardEl = document.getElementById(safeId);
    if (cardEl) cardEl.classList.add('selected');

    showConditionDetails(disease);
}
window.selectPredictionCard = selectPredictionCard;

function showConditionDetails(disease) {
    const details = disease === '__fallback__' ? RESPIRATORY_FALLBACK : DISEASE_DETAILS[disease];
    if (!details) return;

    const displayName = disease === '__fallback__' ? 'Uncertain — Overlapping Respiratory Symptoms' : disease;

    const nameEl = document.getElementById('detail-disease-name');
    const descEl = document.getElementById('detail-disease-desc');
    const careEl = document.getElementById('detail-disease-care');
    const glossaryBox = document.getElementById('detail-glossary-box');
    const glossaryDefEl = document.getElementById('detail-glossary-def');

    if (nameEl) nameEl.innerText = displayName;
    if (descEl) descEl.innerText = details.description;
    if (careEl) careEl.innerText = details.care + "\n\n" + MEDICAL_DISCLAIMER;

    // Display Official Definition from cleaned_respiratory_glossary.csv
    const officialDef = getGlossaryDefinition(disease);
    if (glossaryBox && glossaryDefEl) {
        if (officialDef) {
            glossaryDefEl.innerText = officialDef;
            glossaryBox.classList.remove('hidden');
        } else {
            glossaryDefEl.innerText = details.description;
            glossaryBox.classList.remove('hidden');
        }
    }

    const symptomsContainer = document.getElementById('detail-typical-symptoms');
    if (symptomsContainer) {
        symptomsContainer.innerHTML = details.symptoms.map(sym => {
            const isMatched = activeSymptoms.includes(sym);
            return `
                <span class="med-badge ${isMatched ? 'matched' : ''}">
                    ${isMatched ? '<i class="fa-solid fa-check"></i> ' : ''}${sym}
                </span>
            `;
        }).join('');
    }

    const warningsContainer = document.getElementById('detail-disease-warnings');
    if (warningsContainer) {
        warningsContainer.innerHTML = details.warnings.map(warn => `<li>${warn}</li>`).join('');
    }
}

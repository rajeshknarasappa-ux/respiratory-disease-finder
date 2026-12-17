/**
 * Bernoulli Naive Bayes Symptom Classifier
 */
class SymptomClassifier {
    constructor(modelData) {
        this.allDiseases = modelData.all_diseases;
        this.allSymptoms = modelData.all_symptoms;
        // Support both old key names and new key names from train_model.py
        this.pDisease = modelData.class_priors || modelData.p_disease; // P(D)
        this.pSymptomGivenDisease = modelData.feature_probabilities || modelData.p_symptom_given_disease; // P(S|D)
    }

    /**
     * Predicts diseases based on a list of selected symptoms.
     * @param {string[]} selectedSymptoms - Array of symptom strings that are present.
     * @returns {Array<{disease: string, probability: number}>} - Sorted array of predictions.
     */
    predict(selectedSymptoms) {
        const symptomsSet = new Set(selectedSymptoms.map(s => s.toLowerCase().strip ? s.toLowerCase().strip() : s.toLowerCase().trim()));
        const scores = [];

        // 1. Calculate log probability for each disease
        for (const disease of this.allDiseases) {
            let logProb = Math.log(this.pDisease[disease]);

            for (const symptom of this.allSymptoms) {
                const pSym = this.pSymptomGivenDisease[disease][symptom];
                if (symptomsSet.has(symptom)) {
                    logProb += Math.log(pSym);
                } else {
                    logProb += Math.log(1 - pSym);
                }
            }
            scores.push({ disease, logProb });
        }

        // 2. Convert log probabilities to standard probabilities using the Softmax log-sum-exp trick (shifting to avoid underflow)
        const maxLogProb = Math.max(...scores.map(s => s.logProb));
        
        // Calculate sum of exp(logProb - maxLogProb)
        let sumExp = 0;
        const expScores = scores.map(s => {
            const expVal = Math.exp(s.logProb - maxLogProb);
            sumExp += expVal;
            return { disease: s.disease, expVal };
        });

        // Calculate final probability percentages
        const predictions = expScores.map(s => {
            const prob = s.expVal / sumExp;
            return {
                disease: s.disease,
                probability: Math.round(prob * 1000) / 10 // Round to 1 decimal place (e.g. 84.5)
            };
        });

        // 3. Sort by probability in descending order
        predictions.sort((a, b) => b.probability - a.probability);

        return predictions;
    }
}
window.SymptomClassifier = SymptomClassifier;

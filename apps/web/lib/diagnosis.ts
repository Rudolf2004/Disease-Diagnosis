export const symptoms = [
  "fever", "headache", "chills", "sweating", "body_pain",
  "stomach_pain", "loss_of_appetite", "weakness", "diarrhea",
  "runny_nose", "sneezing", "sore_throat", "cough", "tiredness",
  "vomiting", "nausea"
] as const;

export type Symptom = (typeof symptoms)[number];
export type SymptomAnswers = Record<Symptom, boolean>;

export const symptomLabels: Record<Symptom, string> = {
  fever: "Fever",
  headache: "Headache",
  chills: "Chills",
  sweating: "Unusual sweating",
  body_pain: "Body pain",
  stomach_pain: "Stomach pain",
  loss_of_appetite: "Loss of appetite",
  weakness: "Weakness",
  diarrhea: "Diarrhea",
  runny_nose: "Runny nose",
  sneezing: "Sneezing",
  sore_throat: "Sore throat",
  cough: "Cough",
  tiredness: "Tiredness",
  vomiting: "Vomiting",
  nausea: "Nausea"
};

const rules = {
  malaria: ["fever", "headache", "chills", "sweating", "body_pain"],
  typhoid: ["fever", "stomach_pain", "loss_of_appetite", "weakness", "diarrhea"],
  common_cold: ["runny_nose", "sneezing", "sore_throat", "cough"],
  flu: ["fever", "cough", "body_pain", "tiredness", "headache"],
  food_poisoning: ["vomiting", "diarrhea", "stomach_pain", "nausea"]
} satisfies Record<string, Symptom[]>;

const advice: Record<string, string> = {
  malaria: "Visit a clinic for a malaria test before taking antimalarial medicine.",
  typhoid: "Seek professional testing and use safe drinking water. Do not self-medicate with antibiotics.",
  common_cold: "Rest, drink warm fluids, and monitor your symptoms.",
  flu: "Rest, stay hydrated, and seek medical care if symptoms become severe.",
  food_poisoning: "Replace fluids and seek urgent care if vomiting, diarrhea, weakness, or dehydration continues.",
  unknown_disease: "The symptoms do not clearly match the available rules. Consult a qualified health professional."
};

export interface DiagnosisResult {
  disease: string;
  display_name: string;
  advice: string;
  confidence: number;
  matchedSymptoms: number;
  requiredSymptoms: number;
}

export interface DiagnosisResponse {
  result: DiagnosisResult;
  matches: DiagnosisResult[];
  warning: string;
}

function displayName(value: string) {
  return value.split("_").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
}

export function localDiagnosis(answers: SymptomAnswers): DiagnosisResponse {
  const scored = Object.entries(rules)
    .map(([disease, required]) => {
      const matchedSymptoms = required.filter((item) => answers[item]).length;
      const confidence = Math.round((matchedSymptoms / required.length) * 1000) / 1000;

      return {
        disease,
        display_name: displayName(disease),
        advice: advice[disease],
        confidence,
        matchedSymptoms,
        requiredSymptoms: required.length
      };
    })
    .sort((a, b) => b.confidence - a.confidence);

  const best = scored[0];
  const result = best.confidence >= 0.5
    ? best
    : {
        disease: "unknown_disease",
        display_name: displayName("unknown_disease"),
        advice: advice.unknown_disease,
        confidence: best.confidence,
        matchedSymptoms: best.matchedSymptoms,
        requiredSymptoms: best.requiredSymptoms
      };

  return {
    result,
    matches: scored,
    warning: "Educational prototype only. This result is not a medical diagnosis. Consult a qualified health professional and obtain appropriate tests."
  };
}

export function emptyAnswers(): SymptomAnswers {
  return Object.fromEntries(symptoms.map((symptom) => [symptom, false])) as SymptomAnswers;
}

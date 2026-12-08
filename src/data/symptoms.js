// symptoms.js — Static educational data for the Symptom Explorer.
// This is NOT a diagnostic tool. All content is general health education.
// Replace with curated medical content when reviewed by healthcare professionals.

export const symptoms = [
  {
    id: 'headache',
    label: 'Headache',
    icon: '🤕',
    info: {
      overview: 'Headaches are one of the most common health complaints. Most are not serious and resolve on their own.',
      possibleCauses: ['Tension and stress', 'Dehydration', 'Eye strain', 'Sinus congestion', 'Lack of sleep', 'Caffeine withdrawal'],
      generalAdvice: 'Rest in a quiet, dark room. Stay hydrated. Over-the-counter pain relief may help. Seek medical attention if headaches are severe, sudden, or accompanied by fever, stiff neck, confusion or vision changes.',
      whenToSeeDoctor: 'Immediately if the headache is the "worst of your life", sudden onset, or accompanied by neurological symptoms.',
    },
  },
  {
    id: 'fever',
    label: 'Fever',
    icon: '🌡️',
    info: {
      overview: 'A fever is a temporary rise in body temperature, often a sign that the body is fighting an infection.',
      possibleCauses: ['Viral infections (cold, flu)', 'Bacterial infections', 'Heat exhaustion', 'Inflammatory conditions', 'Certain medications'],
      generalAdvice: 'Stay hydrated. Rest. Light clothing and a cool environment help. Fever-reducing medication may be appropriate. Monitor temperature regularly.',
      whenToSeeDoctor: 'Temperature above 39.4°C (103°F), fever lasting more than 3 days, or accompanied by severe symptoms such as difficulty breathing, rash, or confusion.',
    },
  },
  {
    id: 'cough',
    label: 'Cough',
    icon: '😮‍💨',
    info: {
      overview: 'Coughing is a reflex that helps clear the airways of mucus, irritants and foreign particles.',
      possibleCauses: ['Common cold or flu', 'Allergies', 'Asthma', 'Acid reflux', 'Postnasal drip', 'Respiratory infections'],
      generalAdvice: 'Stay hydrated. Honey and warm liquids can soothe the throat. Avoid irritants like smoke. Humidifiers may help in dry environments.',
      whenToSeeDoctor: 'Cough lasting more than 3 weeks, coughing up blood, accompanied by high fever, shortness of breath or chest pain.',
    },
  },
  {
    id: 'fatigue',
    label: 'Fatigue',
    icon: '😴',
    info: {
      overview: 'Fatigue is a feeling of constant tiredness or weakness that is not relieved by rest.',
      possibleCauses: ['Poor sleep quality', 'Anaemia', 'Thyroid disorders', 'Diabetes', 'Depression or anxiety', 'Nutritional deficiencies'],
      generalAdvice: 'Maintain a regular sleep schedule. Eat a balanced diet. Exercise regularly. Limit caffeine and alcohol. Manage stress.',
      whenToSeeDoctor: 'Fatigue that is persistent, unexplained, or accompanied by other symptoms such as weight loss, pain or shortness of breath.',
    },
  },
  {
    id: 'stomach-pain',
    label: 'Stomach Pain',
    icon: '🤢',
    info: {
      overview: 'Abdominal pain can range from mild discomfort to severe pain and may originate from many different organs.',
      possibleCauses: ['Indigestion', 'Gas and bloating', 'Constipation', 'Food intolerance', 'Gastritis', 'Irritable bowel syndrome'],
      generalAdvice: 'Eat smaller, more frequent meals. Avoid spicy or fatty foods. Stay hydrated. Gentle movement may help with gas. Avoid lying down immediately after eating.',
      whenToSeeDoctor: 'Severe or worsening pain, pain accompanied by fever, vomiting blood, blood in stool, or pain that prevents normal activity.',
    },
  },
  {
    id: 'shortness-of-breath',
    label: 'Shortness of Breath',
    icon: '💨',
    info: {
      overview: 'Shortness of breath (dyspnoea) is the feeling of not being able to breathe deeply enough or fast enough.',
      possibleCauses: ['Asthma', 'Anxiety or panic attacks', 'Anaemia', 'Heart conditions', 'Respiratory infections', 'Obesity'],
      generalAdvice: 'Sit upright. Breathe slowly and deeply. Avoid triggers if known (allergens, smoke). Pursed-lip breathing can help during mild episodes.',
      whenToSeeDoctor: 'Sudden or severe shortness of breath, especially with chest pain, is a medical emergency. Call emergency services immediately.',
    },
  },
  {
    id: 'back-pain',
    label: 'Back Pain',
    icon: '🦴',
    info: {
      overview: 'Back pain is extremely common and can affect the lower, middle or upper back. Most cases improve with self-care.',
      possibleCauses: ['Muscle strain', 'Poor posture', 'Sedentary lifestyle', 'Herniated disc', 'Arthritis', 'Kidney issues'],
      generalAdvice: 'Stay active — bed rest is not recommended for most back pain. Apply heat or cold packs. Gentle stretching and strengthening exercises help. Maintain good posture.',
      whenToSeeDoctor: 'Back pain following an injury, pain radiating down the leg, numbness or weakness, or pain accompanied by bladder/bowel problems.',
    },
  },
  {
    id: 'skin-rash',
    label: 'Skin Rash',
    icon: '🔴',
    info: {
      overview: 'A skin rash is a change in the skin\'s colour, texture or appearance. Rashes have many possible causes.',
      possibleCauses: ['Allergic reaction', 'Contact dermatitis', 'Eczema', 'Heat rash', 'Viral infections', 'Insect bites'],
      generalAdvice: 'Avoid scratching. Keep the area clean and dry. Identify and avoid potential triggers. Cool compresses may relieve itching. Fragrance-free moisturisers can help dry skin.',
      whenToSeeDoctor: 'Rash that spreads rapidly, is accompanied by fever, difficulty breathing, or swelling of the face or throat (possible allergic reaction — seek emergency care).',
    },
  },
]

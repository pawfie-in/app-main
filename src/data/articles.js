// articles.js — Sample health awareness articles for the Health Library.
// Replace with API data when backend is ready.
// All content is general educational information, not medical advice.

export const articles = [
  {
    id: 1,
    title: 'Understanding Hypertension: The Silent Killer',
    category: 'Cardiovascular',
    readTime: '5 min read',
    summary: 'High blood pressure often has no symptoms but significantly increases the risk of heart disease and stroke. Learn how to monitor and manage it.',
    content: `Hypertension, or high blood pressure, is a condition where the force of blood against artery walls is consistently too high. It is often called the "silent killer" because it rarely causes symptoms until serious damage has occurred.

Normal blood pressure is below 120/80 mmHg. Readings consistently above 130/80 mmHg are considered high.

Key risk factors include: excess weight, physical inactivity, high sodium diet, tobacco use, excessive alcohol, stress, and family history.

Prevention and management: Regular exercise (at least 150 minutes per week), a low-sodium diet rich in fruits and vegetables, limiting alcohol, quitting smoking, and stress management techniques.

Always consult a qualified healthcare professional for diagnosis and treatment.`,
    tags: ['Heart Health', 'Prevention', 'Lifestyle'],
    date: '2024-10-15',
  },
  {
    id: 2,
    title: 'Diabetes Awareness: Types, Symptoms and Prevention',
    category: 'Metabolic',
    readTime: '6 min read',
    summary: 'Diabetes affects millions globally. Understanding the difference between Type 1 and Type 2, and how lifestyle changes can prevent or manage the condition.',
    content: `Diabetes is a chronic condition that affects how the body processes blood sugar (glucose). There are two main types:

Type 1 Diabetes: An autoimmune condition where the pancreas produces little or no insulin. It typically develops in childhood or adolescence.

Type 2 Diabetes: The most common form, where the body doesn't use insulin effectively. It is strongly linked to lifestyle factors.

Common symptoms include: increased thirst, frequent urination, fatigue, blurred vision, slow-healing wounds.

Prevention of Type 2: Maintaining a healthy weight, regular physical activity, a balanced diet low in refined sugars, and regular blood sugar monitoring.

This article is for educational purposes only. Please consult a doctor for diagnosis and treatment.`,
    tags: ['Diabetes', 'Prevention', 'Nutrition'],
    date: '2024-09-28',
  },
  {
    id: 3,
    title: 'Mental Health Matters: Recognising Anxiety and Depression',
    category: 'Mental Health',
    readTime: '7 min read',
    summary: 'Mental health conditions are as real as physical ones. This article explains the signs of anxiety and depression and encourages seeking professional support.',
    content: `Mental health is an essential part of overall wellbeing. Anxiety and depression are among the most common mental health conditions worldwide.

Anxiety symptoms: persistent worry, restlessness, difficulty concentrating, sleep disturbances, physical symptoms like rapid heartbeat.

Depression symptoms: persistent sadness, loss of interest in activities, fatigue, changes in appetite or sleep, feelings of worthlessness.

It is important to remember that these are medical conditions, not personal weaknesses. Effective treatments exist, including therapy, medication and lifestyle changes.

If you or someone you know is struggling, please reach out to a qualified mental health professional. In a crisis, contact a local helpline immediately.`,
    tags: ['Mental Health', 'Awareness', 'Wellbeing'],
    date: '2024-11-01',
  },
  {
    id: 4,
    title: 'Vaccination: Why It Matters for Everyone',
    category: 'Preventive Care',
    readTime: '4 min read',
    summary: 'Vaccines are one of the most effective public health tools available. Learn about common vaccines, their importance and addressing common misconceptions.',
    content: `Vaccination is the process of introducing a weakened or inactivated form of a pathogen into the body to stimulate the immune system to produce antibodies.

Key vaccines for adults in India include: Influenza (annual), Hepatitis B, Tetanus-Diphtheria, and COVID-19 boosters as recommended.

Herd immunity: When a sufficient proportion of a population is vaccinated, it protects those who cannot be vaccinated (such as newborns and immunocompromised individuals).

Common misconceptions: Vaccines do not cause the diseases they protect against. Side effects are typically mild and temporary. The benefits far outweigh the risks.

Consult your doctor for a personalised vaccination schedule.`,
    tags: ['Vaccination', 'Public Health', 'Prevention'],
    date: '2024-08-20',
  },
  {
    id: 5,
    title: 'First Aid Basics: What to Do in Common Emergencies',
    category: 'First Aid',
    readTime: '8 min read',
    summary: 'Knowing basic first aid can save lives. This guide covers what to do in common emergencies including burns, cuts, choking and fainting.',
    content: `First aid is the immediate assistance given to a person suffering from a minor or serious illness or injury before professional medical help arrives.

Burns: Cool the burn under running water for at least 10 minutes. Do not apply ice, butter or toothpaste. Cover with a clean, non-fluffy material.

Cuts and bleeding: Apply firm pressure with a clean cloth. Elevate the injured area if possible. Seek medical help if bleeding does not stop.

Choking (adult): Encourage coughing. If ineffective, give up to 5 back blows between the shoulder blades. If still choking, give up to 5 abdominal thrusts (Heimlich manoeuvre).

Fainting: Lay the person flat and raise their legs. Loosen tight clothing. Do not give anything to eat or drink until fully conscious.

This is general guidance only. Consider taking a certified first-aid course for comprehensive training.`,
    tags: ['First Aid', 'Emergency', 'Safety'],
    date: '2024-07-10',
  },
  {
    id: 6,
    title: 'Nutrition Fundamentals: Building a Balanced Diet',
    category: 'Nutrition',
    readTime: '5 min read',
    summary: 'Good nutrition is the foundation of good health. Learn about macronutrients, micronutrients and practical tips for eating well on any budget.',
    content: `A balanced diet provides the nutrients your body needs to function correctly. It includes a variety of foods in the right proportions.

Macronutrients: Carbohydrates (primary energy source), Proteins (building and repair), Fats (energy, hormone production, vitamin absorption).

Micronutrients: Vitamins and minerals that support immune function, bone health, and hundreds of other processes.

Practical tips: Fill half your plate with vegetables and fruits. Choose whole grains over refined grains. Include a source of protein at every meal. Limit added sugars and processed foods. Stay hydrated.

Nutritional needs vary by age, sex, activity level and health status. Consult a registered dietitian for personalised advice.`,
    tags: ['Nutrition', 'Diet', 'Lifestyle'],
    date: '2024-10-05',
  },
]

export const articleCategories = ['All', 'Cardiovascular', 'Metabolic', 'Mental Health', 'Preventive Care', 'First Aid', 'Nutrition']

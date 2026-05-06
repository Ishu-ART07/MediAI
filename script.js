// Health conditions database
const medicalDatabase = {
    symptoms: {
        // Cold-related symptoms
        'cold': {
            keywords: ['cold', 'runny nose', 'nasal congestion', 'cough', 'sore throat', 'sneeze'],
            condition: 'Common Cold',
            description: 'Mild viral infection affecting upper respiratory tract',
            actions: ['Rest for 7-10 days', 'Stay hydrated', 'Use saline nasal drops', 'Gargle with salt water', 'OTC pain relievers if needed'],
            urgency: 'low'
        },

        // Fever-related
        'fever': {
            keywords: ['fever', 'high temperature', 'temperature', 'feverish', 'hot'],
            condition: 'Fever/Viral Infection',
            description: 'Body\'s immune response to infection',
            actions: ['Monitor temperature regularly', 'Drink plenty of fluids', 'Take acetaminophen or ibuprofen', 'Wear light clothing', 'If fever persists >3 days, see doctor'],
            urgency: 'moderate'
        },

        // Headache
        'headache': {
            keywords: ['headache', 'head pain', 'migraine', 'tension headache', 'throbbing head'],
            condition: 'Headache',
            description: 'Pain or discomfort in the head or neck area',
            actions: ['Rest in a dark, quiet room', 'Apply hot/cold compress', 'Stay hydrated', 'Take OTC pain reliever', 'If persistent, consult doctor'],
            urgency: 'low'
        },

        // Cough
        'cough': {
            keywords: ['cough', 'dry cough', 'wet cough', 'chronic cough', 'persistent cough'],
            condition: 'Cough/Respiratory Issue',
            description: 'Reflex to clear airways of irritants',
            actions: ['Drink warm liquids', 'Use honey or cough syrup', 'Use humidifier', 'Avoid irritants', 'See doctor if lasts >2 weeks'],
            urgency: 'low'
        },

        // Sore Throat
        'sore throat': {
            keywords: ['sore throat', 'throat pain', 'throat infection', 'pharyngitis', 'angina'],
            condition: 'Sore Throat',
            description: 'Inflammation of throat tissues',
            actions: ['Gargle with salt water', 'Drink warm liquids', 'Use throat lozenges', 'Take pain reliever', 'Rest voice if possible'],
            urgency: 'low'
        },

        // Stomach/Digestive Issues
        'stomach': {
            keywords: ['stomach pain', 'abdominal pain', 'nausea', 'vomiting', 'diarrhea', 'upset stomach', 'indigestion'],
            condition: 'Gastrointestinal Issue',
            description: 'Stomach or digestive system disturbance',
            actions: ['Eat bland foods (rice, toast, banana)', 'Stay hydrated with small sips', 'Avoid dairy and fatty foods', 'Take antacid if needed', 'If severe or persistent, see doctor'],
            urgency: 'moderate'
        },

        // Back Pain
        'back pain': {
            keywords: ['back pain', 'lower back pain', 'back ache', 'back injury', 'sprain'],
            condition: 'Back Pain',
            description: 'Pain or discomfort in the back',
            actions: ['Rest on firm surface', 'Apply hot/cold pack', 'Do gentle stretching', 'Take pain reliever', 'See doctor if lasts >1 week'],
            urgency: 'low'
        },

        // Fatigue
        'fatigue': {
            keywords: ['fatigue', 'tired', 'exhaustion', 'weakness', 'lack of energy', 'sleepiness'],
            condition: 'Fatigue/Weakness',
            description: 'Extreme tiredness or lack of energy',
            actions: ['Get adequate rest (7-8 hours)', 'Eat balanced meals', 'Stay hydrated', 'Exercise lightly', 'If persistent, consult doctor'],
            urgency: 'low'
        },

        // Allergy
        'allergy': {
            keywords: ['allergy', 'allergic', 'itchy', 'hives', 'rash', 'itching', 'allergies'],
            condition: 'Allergic Reaction',
            description: 'Immune system reaction to allergen',
            actions: ['Identify and avoid trigger', 'Take antihistamine', 'Use hydrocortisone cream for rash', 'Wash affected area', 'If severe, seek immediate help'],
            urgency: 'moderate'
        },

        // Insomnia
        'insomnia': {
            keywords: ['insomnia', 'cannot sleep', 'trouble sleeping', 'sleep problem', 'sleepless'],
            condition: 'Insomnia',
            description: 'Difficulty falling or staying asleep',
            actions: ['Maintain regular sleep schedule', 'Avoid caffeine before bed', 'Create dark, quiet environment', 'Try relaxation techniques', 'See doctor if chronic'],
            urgency: 'low'
        }
    },

    // Emergency conditions
    emergencies: {
        keywords: [
            'chest pain', 'heart attack', 'difficulty breathing', 'shortness of breath', 'severe breathing',
            'severe chest pain', 'crushing chest', 'severe allergic', 'anaphylaxis', 'unconscious', 'bleeding heavily',
            'severe bleeding', 'loss of consciousness', 'stroke', 'severe headache with fever', 'seizure', 'poison'
        ],
        message: '🚨 EMERGENCY - SEEK IMMEDIATE MEDICAL ATTENTION!',
        actions: ['Call emergency services (911/999/112) immediately', 'Do not wait', 'Provide accurate information to paramedics', 'Follow dispatcher instructions'],
        urgency: 'critical'
    }
};

// Form submission handler
document.getElementById('healthForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const symptoms = document.getElementById('symptoms').value.trim().toLowerCase();

    // Validate inputs
    if (!name || !age || !symptoms) {
        alert('Please fill in all fields');
        return;
    }

    // Analyze symptoms and get assessment
    const assessment = analyzeSymptoms(name, age, symptoms);
    
    // Display results
    displayResults(assessment);
});

// Analyze symptoms against database
function analyzeSymptoms(name, age, symptoms) {
    const ageNum = parseInt(age);

    // Check for emergencies first
    const emergencyMatch = medicalDatabase.emergencies.keywords.some(keyword => 
        symptoms.includes(keyword.toLowerCase())
    );

    if (emergencyMatch) {
        return {
            name: name,
            age: age,
            symptoms: symptoms,
            conditions: medicalDatabase.emergencies.message,
            actions: medicalDatabase.emergencies.actions,
            urgency: medicalDatabase.emergencies.urgency,
            isEmergency: true
        };
    }

    // Check for specific conditions
    let matchedConditions = [];
    let allActions = [];
    let maxUrgency = 'low';

    for (const [key, condition] of Object.entries(medicalDatabase.symptoms)) {
        const isMatch = condition.keywords.some(keyword => 
            symptoms.includes(keyword.toLowerCase())
        );

        if (isMatch) {
            matchedConditions.push(condition.condition);
            allActions.push(...condition.actions);
            
            // Set max urgency
            const urgencyLevels = { 'critical': 3, 'high': 2, 'moderate': 1, 'low': 0 };
            if (urgencyLevels[condition.urgency] > urgencyLevels[maxUrgency]) {
                maxUrgency = condition.urgency;
            }
        }
    }

    // Age-based recommendations
    let ageSpecificAdvice = '';
    if (ageNum < 5) {
        ageSpecificAdvice = 'For children under 5, please consult a pediatrician before using any medications.';
        maxUrgency = maxUrgency === 'low' ? 'moderate' : maxUrgency;
    } else if (ageNum > 65) {
        ageSpecificAdvice = 'For seniors over 65, monitor symptoms closely and consult doctor if symptoms persist.';
    }

    // Prepare final assessment
    const assessment = {
        name: name,
        age: age,
        symptoms: symptoms,
        conditions: matchedConditions.length > 0 
            ? matchedConditions.join(', ')
            : 'Based on your description, your symptoms might indicate a common condition.',
        actions: matchedConditions.length > 0
            ? [...new Set(allActions)].slice(0, 5)
            : [
                'Monitor your symptoms',
                'Stay hydrated and rest',
                'Use OTC medication if needed',
                'If symptoms worsen, see a doctor',
                'Keep track of symptom progression'
            ],
        urgency: maxUrgency,
        ageAdvice: ageSpecificAdvice,
        isEmergency: false
    };

    return assessment;
}

// Display results in table format
function displayResults(assessment) {
    // Hide form, show results
    document.getElementById('inputSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';

    // Populate results
    document.getElementById('displayName').textContent = assessment.name;
    document.getElementById('tableDisplayName').textContent = assessment.name;
    document.getElementById('tableDisplayAge').textContent = assessment.age + ' years old';
    document.getElementById('tableDisplaySymptoms').textContent = capitalizeFirstLetter(assessment.symptoms);
    document.getElementById('possibleConditions').textContent = capitalizeFirstLetter(assessment.conditions);

    // Format actions
    let actionsHTML = '<ul style="margin: 5px 0; padding-left: 20px;">';
    assessment.actions.forEach(action => {
        actionsHTML += `<li>${action}</li>`;
    });
    if (assessment.ageAdvice) {
        actionsHTML += `<li><strong>${assessment.ageAdvice}</strong></li>`;
    }
    actionsHTML += '<li><strong>Consult a healthcare professional for accurate diagnosis and treatment</strong></li></ul>';
    document.getElementById('recommendedActions').innerHTML = actionsHTML;

    // Format urgency level with styling
    const urgencyClass = `urgency-${assessment.urgency}`;
    const urgencyText = assessment.urgency.charAt(0).toUpperCase() + assessment.urgency.slice(1);
    const urgencyEmoji = {
        'critical': '🚨',
        'high': '⚠️',
        'moderate': '⏱️',
        'low': '✅'
    };
    document.getElementById('urgencyLevel').innerHTML = 
        `<span class="${urgencyClass}">${urgencyEmoji[assessment.urgency]} ${urgencyText}</span>`;

    // Scroll to results
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

// Go back to form
function goBack() {
    document.getElementById('inputSection').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('healthForm').reset();
    document.getElementById('inputSection').scrollIntoView({ behavior: 'smooth' });
}

// Utility function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
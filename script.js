// Medical Database
const medicalDatabase = {
    symptoms: {
        'cold': {
            keywords: ['cold', 'runny nose', 'nasal congestion', 'cough', 'sore throat', 'sneeze'],
            condition: 'Common Cold',
            actions: ['Rest for 7-10 days', 'Stay hydrated', 'Use saline nasal drops', 'Gargle with salt water'],
            urgency: 'low'
        },
        'fever': {
            keywords: ['fever', 'high temperature', 'temperature', 'feverish', 'hot'],
            condition: 'Fever/Viral Infection',
            actions: ['Monitor temperature regularly', 'Drink plenty of fluids', 'Take acetaminophen or ibuprofen', 'Wear light clothing'],
            urgency: 'moderate'
        },
        'headache': {
            keywords: ['headache', 'head pain', 'migraine', 'tension headache'],
            condition: 'Headache',
            actions: ['Rest in a dark, quiet room', 'Apply hot/cold compress', 'Stay hydrated', 'Take OTC pain reliever'],
            urgency: 'low'
        },
        'cough': {
            keywords: ['cough', 'dry cough', 'wet cough', 'chronic cough'],
            condition: 'Cough/Respiratory Issue',
            actions: ['Drink warm liquids', 'Use honey or cough syrup', 'Use humidifier', 'Avoid irritants'],
            urgency: 'low'
        },
        'sore throat': {
            keywords: ['sore throat', 'throat pain', 'throat infection'],
            condition: 'Sore Throat',
            actions: ['Gargle with salt water', 'Drink warm liquids', 'Use throat lozenges', 'Take pain reliever'],
            urgency: 'low'
        },
        'stomach': {
            keywords: ['stomach pain', 'abdominal pain', 'nausea', 'vomiting', 'diarrhea', 'indigestion'],
            condition: 'Gastrointestinal Issue',
            actions: ['Eat bland foods', 'Stay hydrated with small sips', 'Avoid dairy and fatty foods', 'Take antacid if needed'],
            urgency: 'moderate'
        },
        'back pain': {
            keywords: ['back pain', 'lower back pain', 'back ache', 'back injury'],
            condition: 'Back Pain',
            actions: ['Rest on firm surface', 'Apply hot/cold pack', 'Do gentle stretching', 'Take pain reliever'],
            urgency: 'low'
        },
        'fatigue': {
            keywords: ['fatigue', 'tired', 'exhaustion', 'weakness', 'lack of energy'],
            condition: 'Fatigue/Weakness',
            actions: ['Get adequate rest', 'Eat balanced meals', 'Stay hydrated', 'Exercise lightly'],
            urgency: 'low'
        },
        'allergy': {
            keywords: ['allergy', 'allergic', 'itchy', 'hives', 'rash'],
            condition: 'Allergic Reaction',
            actions: ['Identify and avoid trigger', 'Take antihistamine', 'Use hydrocortisone cream', 'Wash affected area'],
            urgency: 'moderate'
        },
        'insomnia': {
            keywords: ['insomnia', 'cannot sleep', 'trouble sleeping', 'sleep problem'],
            condition: 'Insomnia',
            actions: ['Maintain regular sleep schedule', 'Avoid caffeine before bed', 'Create dark environment', 'Try relaxation techniques'],
            urgency: 'low'
        }
    },
    emergencies: {
        keywords: ['chest pain', 'heart attack', 'difficulty breathing', 'severe breathing', 'severe chest', 'anaphylaxis', 'stroke', 'seizure', 'unconscious'],
        message: '🚨 EMERGENCY - SEEK IMMEDIATE MEDICAL ATTENTION!',
        actions: ['Call emergency services (911/999/112) immediately', 'Do not wait', 'Provide accurate information to paramedics'],
        urgency: 'critical'
    }
};

// Health Chat Database
const healthChatResponses = {
    'blood pressure': 'Normal blood pressure is below 120/80 mmHg. High BP can increase risk of heart disease and stroke. Check regularly and consult your doctor if elevated.',
    'diabetes': 'Diabetes is a condition where blood sugar levels are too high. Manage with diet, exercise, medication (if prescribed), and regular monitoring. Always consult your doctor.',
    'cholesterol': 'High cholesterol can lead to heart disease. Reduce by eating healthy fats, exercising, and avoiding processed foods. Ask your doctor about your cholesterol levels.',
    'weight loss': 'Healthy weight loss involves balanced diet and regular exercise. Aim for 1-2 pounds per week. Consult a nutritionist or doctor for personalized advice.',
    'exercise': 'Adults should aim for 150 minutes of moderate exercise weekly. Include cardio, strength training, and flexibility work. Start slowly and gradually increase intensity.',
    'sleep': 'Adults need 7-9 hours of quality sleep. Maintain a regular schedule, avoid screens before bed, and create a dark, cool environment.',
    'stress': 'Manage stress through exercise, meditation, breathing techniques, and social support. If persistent, consider professional help from a counselor.',
    'nutrition': 'Eat a balanced diet with fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit sugar, salt, and processed foods.',
    'hydration': 'Drink at least 8 glasses of water daily. More if exercising or in hot weather. Proper hydration improves energy and focus.',
    'vaccination': 'Vaccinations protect against serious diseases. Stay updated with recommended vaccines for your age and health status.',
    'default': 'I\'m your AI health assistant. You can ask me about common health conditions, symptoms, wellness tips, and general health information. For serious concerns, always consult a healthcare professional.'
};

// Tab Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tab = this.getAttribute('data-tab');
        switchTab(tab);
    });
});

function switchTab(tabName) {
    // Remove active class from all buttons and contents
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected button and content
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// ==================== HEALTH ASSESSMENT ====================
document.getElementById('healthForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const symptoms = document.getElementById('symptoms').value.trim().toLowerCase();

    if (!name || !age || !symptoms) {
        alert('Please fill in all fields');
        return;
    }

    const assessment = analyzeSymptoms(name, age, symptoms);
    displayResults(assessment);
});

function analyzeSymptoms(name, age, symptoms) {
    const ageNum = parseInt(age);

    // Check for emergencies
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

    const assessment = {
        name: name,
        age: age,
        symptoms: symptoms,
        conditions: matchedConditions.length > 0 
            ? matchedConditions.join(', ')
            : 'Based on your description, symptoms might indicate a common condition.',
        actions: matchedConditions.length > 0
            ? [...new Set(allActions)].slice(0, 5)
            : ['Monitor your symptoms', 'Stay hydrated and rest', 'Use OTC medication if needed', 'If symptoms worsen, see a doctor'],
        urgency: maxUrgency,
        ageAdvice: ageSpecificAdvice,
        isEmergency: false
    };

    return assessment;
}

function displayResults(assessment) {
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('healthForm').style.display = 'none';

    document.getElementById('displayName').textContent = assessment.name;
    document.getElementById('tableDisplayName').textContent = assessment.name;
    document.getElementById('tableDisplayAge').textContent = assessment.age + ' years old';
    document.getElementById('tableDisplaySymptoms').textContent = assessment.symptoms.charAt(0).toUpperCase() + assessment.symptoms.slice(1);
    document.getElementById('possibleConditions').textContent = assessment.conditions.charAt(0).toUpperCase() + assessment.conditions.slice(1);

    let actionsHTML = '<ul style="margin: 5px 0; padding-left: 20px;">';
    assessment.actions.forEach(action => {
        actionsHTML += `<li>${action}</li>`;
    });
    if (assessment.ageAdvice) {
        actionsHTML += `<li><strong>${assessment.ageAdvice}</strong></li>`;
    }
    actionsHTML += '<li><strong>Consult a healthcare professional for accurate diagnosis</strong></li></ul>';
    document.getElementById('recommendedActions').innerHTML = actionsHTML;

    const urgencyClass = `urgency-${assessment.urgency}`;
    const urgencyText = assessment.urgency.charAt(0).toUpperCase() + assessment.urgency.slice(1);
    const urgencyEmoji = { 'critical': '🚨', 'high': '⚠️', 'moderate': '⏱️', 'low': '✅' };
    document.getElementById('urgencyLevel').innerHTML = 
        `<span class="${urgencyClass}">${urgencyEmoji[assessment.urgency]} ${urgencyText}</span>`;
}

function goBack() {
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('healthForm').style.display = 'block';
    document.getElementById('healthForm').reset();
}

// ==================== TODO LIST ====================
class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        document.getElementById('addBtn').addEventListener('click', () => this.addTodo());
        document.getElementById('todoInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        document.getElementById('clearBtn').addEventListener('click', () => this.clearCompleted());
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.getAttribute('data-filter');
                this.render();
            });
        });

        this.render();
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (!text) {
            alert('Please enter a task');
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date()
        };

        this.todos.push(todo);
        this.saveTodos();
        input.value = '';
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveTodos();
        this.render();
    }

    getFilteredTodos() {
        switch(this.currentFilter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const todoList = document.getElementById('todoList');
        const filteredTodos = this.getFilteredTodos();

        todoList.innerHTML = '';

        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<li style="padding: 20px; text-align: center; color: rgba(224, 224, 224, 0.5);">No tasks yet!</li>';
        } else {
            filteredTodos.forEach(todo => {
                const li = document.createElement('li');
                li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                li.innerHTML = `
                    <span class="todo-text">${todo.text}</span>
                    <div class="todo-actions">
                        <button class="todo-btn todo-btn-check" onclick="todoApp.toggleTodo(${todo.id})">
                            ${todo.completed ? '↩️ Undo' : '✓ Done'}
                        </button>
                        <button class="todo-btn todo-btn-delete" onclick="todoApp.deleteTodo(${todo.id})">🗑️ Delete</button>
                    </div>
                `;
                todoList.appendChild(li);
            });
        }

        // Update stats
        const totalTodos = this.todos.length;
        const completedTodos = this.todos.filter(t => t.completed).length;
        document.getElementById('totalTodos').textContent = totalTodos;
        document.getElementById('completedTodos').textContent = completedTodos;
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadTodos() {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    }
}

const todoApp = new TodoApp();

// ==================== HEALTH CHAT ====================
class HealthChat {
    constructor() {
        this.messages = this.loadMessages();
        this.init();
    }

    init() {
        document.getElementById('sendBtn').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        this.renderMessages();
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();

        if (!message) return;

        // Add user message
        this.messages.push({ type: 'user', text: message });
        input.value = '';

        // Get AI response
        const response = this.getAIResponse(message);
        this.messages.push({ type: 'ai', text: response });

        this.saveMessages();
        this.renderMessages();
        this.scrollToBottom();
    }

    getAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [key, response] of Object.entries(healthChatResponses)) {
            if (lowerMessage.includes(key)) {
                return response;
            }
        }
        
        return healthChatResponses['default'];
    }

    renderMessages() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = '';

        this.messages.forEach(msg => {
            const div = document.createElement('div');
            div.className = `chat-message ${msg.type}`;
            div.textContent = msg.text;
            chatMessages.appendChild(div);
        });
    }

    scrollToBottom() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    saveMessages() {
        localStorage.setItem('chatMessages', JSON.stringify(this.messages));
    }

    loadMessages() {
        const saved = localStorage.getItem('chatMessages');
        return saved ? JSON.parse(saved) : [];
    }
}

const healthChat = new HealthChat();
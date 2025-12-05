// Default Questions Data
const defaultQuestions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
        correct: 1
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Au", "Ag", "Fe", "Pb"],
        correct: 0
    },
    {
        question: "In which year did World War II end?",
        options: ["1945", "1939", "1918", "1950"],
        correct: 0
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correct: 2
    },
    {
        question: "Which element has the atomic number 1?",
        options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
        correct: 2
    },
    {
        question: "What is the main ingredient in Guacamole?",
        options: ["Tomato", "Avocado", "Onion", "Pepper"],
        correct: 1
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        correct: 2
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "Which continent is the Sahara Desert located in?",
        options: ["Asia", "South America", "Africa", "Australia"],
        correct: 2
    },
    {
        question: "What is the speed of light?",
        options: ["300,000 km/s", "150,000 km/s", "1,000 km/s", "Sound speed"],
        correct: 0
    },
    {
        question: "Which organ pumps blood throughout the human body?",
        options: ["Brain", "Lungs", "Heart", "Liver"],
        correct: 2
    },
    {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correct: 2
    },
    {
        question: "Which country is home to the Kangaroo?",
        options: ["New Zealand", "South Africa", "Australia", "Brazil"],
        correct: 2
    },
    {
        question: "What is the boiling point of water at sea level?",
        options: ["90°C", "100°C", "110°C", "120°C"],
        correct: 1
    },
    {
        question: "Who discovered Penicillin?",
        options: ["Marie Curie", "Alexander Fleming", "Isaac Newton", "Albert Einstein"],
        correct: 1
    },
    {
        question: "What is the currency of Japan?",
        options: ["Yuan", "Won", "Yen", "Dollar"],
        correct: 2
    },
    {
        question: "How many bones are in the adult human body?",
        options: ["206", "208", "210", "212"],
        correct: 0
    }
];

// State
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let editingQuestionIndex = -1;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const editorScreen = document.getElementById('editor-screen');
const questionModal = document.getElementById('question-modal');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');
const editModeBtn = document.getElementById('edit-mode-btn');
const closeEditorBtn = document.getElementById('close-editor-btn');
const addQuestionBtn = document.getElementById('add-question-btn');
const saveQuestionsBtn = document.getElementById('save-questions-btn');
const resetDefaultsBtn = document.getElementById('reset-defaults-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const saveSingleQuestionBtn = document.getElementById('save-single-question-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionNumber = document.getElementById('question-number');
const scoreDisplay = document.getElementById('score-display');
const progressFill = document.getElementById('progress-fill');
const finalPercentage = document.getElementById('final-percentage');
const finalScoreText = document.getElementById('final-score-text');
const questionsList = document.getElementById('questions-list');

const editQuestionText = document.getElementById('edit-question-text');
const editOptionsList = document.getElementById('edit-options-list');

// Initialization
function init() {
    loadQuestions();
    setupEventListeners();
}

function loadQuestions() {
    const saved = localStorage.getItem('quizQuestions');
    if (saved) {
        questions = JSON.parse(saved);
    } else {
        questions = JSON.parse(JSON.stringify(defaultQuestions)); // Deep copy
    }
}

function setupEventListeners() {
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', startQuiz);
    homeBtn.addEventListener('click', showHome);
    editModeBtn.addEventListener('click', openEditor);
    closeEditorBtn.addEventListener('click', closeEditor);
    addQuestionBtn.addEventListener('click', () => openQuestionModal());
    saveQuestionsBtn.addEventListener('click', saveQuestionsToStorage);
    resetDefaultsBtn.addEventListener('click', resetToDefaults);
    cancelEditBtn.addEventListener('click', () => questionModal.classList.add('hidden'));
    saveSingleQuestionBtn.addEventListener('click', saveSingleQuestion);
}

// Navigation
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        setTimeout(() => {
            if (!s.classList.contains('active')) s.classList.add('hidden');
        }, 400);
    });

    screen.classList.remove('hidden');
    // Small delay to allow display:block to apply before opacity transition
    setTimeout(() => {
        screen.classList.add('active');
    }, 10);
}

function showHome() {
    showScreen(startScreen);
}

// Quiz Logic
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    // Shuffle questions for better experience? User asked for 20 questions. 
    // Let's keep order or shuffle. Let's shuffle to make it interesting.
    // Actually, for "learning enhancement", random order is good.
    // But if we want to test specific 20, we should maybe keep them.
    // Let's just use the array as is for now to respect the "Editor" order.

    showScreen(quizScreen);
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.textContent = q.question;
    questionNumber.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;

    // Update Progress
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIndex, btn) {
    // Prevent multiple clicks
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(b => b.onclick = null);

    const q = questions[currentQuestionIndex];
    if (selectedIndex === q.correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        // Highlight correct answer
        buttons[q.correct].classList.add('correct');
    }

    scoreDisplay.textContent = `Score: ${score}`;

    // Wait and go to next
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    showScreen(resultScreen);
    const percentage = Math.round((score / questions.length) * 100);
    const wrong = questions.length - score;
    finalPercentage.textContent = `${percentage}%`;
    finalScoreText.innerHTML = `Correct: <strong>${score}</strong><br>Wrong: <strong>${wrong}</strong>`;
}

// Editor Logic
function openEditor() {
    renderQuestionsList();
    showScreen(editorScreen);
}

function closeEditor() {
    showHome();
}

function renderQuestionsList() {
    questionsList.innerHTML = '';
    questions.forEach((q, index) => {
        const item = document.createElement('div');
        item.classList.add('question-item');

        const text = document.createElement('span');
        text.classList.add('question-item-text');
        text.textContent = `${index + 1}. ${q.question}`;

        const actions = document.createElement('div');
        actions.classList.add('question-actions');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('secondary-btn');
        editBtn.onclick = () => openQuestionModal(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('danger-btn');
        deleteBtn.onclick = () => deleteQuestion(index);

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        item.appendChild(text);
        item.appendChild(actions);
        questionsList.appendChild(item);
    });
}

function deleteQuestion(index) {
    if (confirm('Are you sure you want to delete this question?')) {
        questions.splice(index, 1);
        renderQuestionsList();
    }
}

function openQuestionModal(index = -1) {
    editingQuestionIndex = index;
    questionModal.classList.remove('hidden');

    editOptionsList.innerHTML = '';

    if (index >= 0) {
        // Edit existing
        const q = questions[index];
        editQuestionText.value = q.question;

        // Create 4 option inputs (or dynamic, but 4 is standard)
        // We'll stick to 4 for simplicity as per the default data structure
        for (let i = 0; i < 4; i++) {
            addOptionInput(i, q.options[i], i === q.correct);
        }
    } else {
        // New Question
        editQuestionText.value = '';
        for (let i = 0; i < 4; i++) {
            addOptionInput(i, '', i === 0); // Default first as correct
        }
    }
}

function addOptionInput(index, value, isCorrect) {
    const row = document.createElement('div');
    row.classList.add('edit-option-row');

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'correct-answer';
    radio.value = index;
    radio.checked = isCorrect;

    const input = document.createElement('input');
    input.type = 'text';
    input.value = value || '';
    input.placeholder = `Option ${index + 1}`;
    input.dataset.index = index;

    row.appendChild(radio);
    row.appendChild(input);
    editOptionsList.appendChild(row);
}

function saveSingleQuestion() {
    const text = editQuestionText.value.trim();
    if (!text) {
        alert('Please enter a question text.');
        return;
    }

    const optionInputs = editOptionsList.querySelectorAll('input[type="text"]');
    const radioInputs = editOptionsList.querySelectorAll('input[type="radio"]');

    const options = [];
    let correctIndex = 0;
    let hasEmptyOption = false;

    optionInputs.forEach((input, idx) => {
        const val = input.value.trim();
        if (!val) hasEmptyOption = true;
        options.push(val);
    });

    if (hasEmptyOption) {
        alert('Please fill in all options.');
        return;
    }

    radioInputs.forEach((radio, idx) => {
        if (radio.checked) correctIndex = idx;
    });

    const newQuestion = {
        question: text,
        options: options,
        correct: correctIndex
    };

    if (editingQuestionIndex >= 0) {
        questions[editingQuestionIndex] = newQuestion;
    } else {
        questions.push(newQuestion);
    }

    questionModal.classList.add('hidden');
    renderQuestionsList();
}

function saveQuestionsToStorage() {
    localStorage.setItem('quizQuestions', JSON.stringify(questions));
    alert('Questions saved successfully!');
}

function resetToDefaults() {
    if (confirm('Are you sure? This will erase all your custom questions.')) {
        questions = JSON.parse(JSON.stringify(defaultQuestions));
        localStorage.removeItem('quizQuestions');
        renderQuestionsList();
    }
}

// Start
init();

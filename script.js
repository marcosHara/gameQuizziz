
// Perguntas sobre as maravilhas do mundo
const questions = [
    {
        question: "Qual destas NÃO é uma das Sete Maravilhas do Mundo Antigo?",
        options: [
            "Estátua de Zeus em Olímpia",
            "Jardins Suspensos da Babilônia",
            "Coliseu de Roma",
            "Mausoléu de Halicarnasso"
        ],
        correct: 2
    },
    {
        question: "Qual a única das Sete Maravilhas do Mundo Antigo que ainda existe?",
        options: [
            "Farol de Alexandria",
            "Pirâmide de Gizé",
            "Templo de Ártemis",
            "Estátua de Zeus em Olímpia"
        ],
        correct: 1
    },
    {
        question: "Onde estão localizadas as famosas Pirâmides de Gizé?",
        options: [
            "México",
            "Egito",
            "Peru",
            "China"
        ],
        correct: 1
    },
    {
        question: "Qual destes monumentos faz parte das Novas Sete Maravilhas do Mundo?",
        options: [
            "Torre Eiffel",
            "Estátua da Liberdade",
            "Cristo Redentor",
            "Big Ben"
        ],
        correct: 2
    },
    {
        question: "Em que cidade italiana está localizado o Coliseu?",
        options: [
            "Veneza",
            "Florença",
            "Roma",
            "Milão"
        ],
        correct: 2
    },
    {
        question: "Qual destas maravilhas foi construída pelo imperador Shah Jahan em memória de sua esposa?",
        options: [
            "Grande Muralha da China",
            "Taj Mahal",
            "Petra",
            "Chichén Itzá"
        ],
        correct: 1
    },
    {
        question: "Qual destas maravilhas é uma antiga cidade esculpida em rochas na Jordânia?",
        options: [
            "Machu Picchu",
            "Petra",
            "Chichén Itzá",
            "Coliseu"
        ],
        correct: 1
    },
    {
        question: "A Grande Muralha da China foi construída principalmente para:",
        options: [
            "Controlar as fronteiras",
            "Proteção contra invasões",
            "Observações astronômicas",
            "Cerimônias religiosas"
        ],
        correct: 1
    },
    {
        question: "Em que país está localizado o sítio arqueológico de Chichén Itzá?",
        options: [
            "Peru",
            "Guatemala",
            "México",
            "Honduras"
        ],
        correct: 2
    },
    {
        question: "Machu Picchu, a 'cidade perdida dos Incas', está localizada em qual país?",
        options: [
            "Bolívia",
            "Chile",
            "Peru",
            "Equador"
        ],
        correct: 2
    },
    {
        question: "Qual destas maravilhas é um anfiteatro localizado no centro de Roma?",
        options: [
            "Panteão",
            "Coliseu",
            "Fórum Romano",
            "Circus Maximus"
        ],
        correct: 1
    },
    {
        question: "O Cristo Redentor, uma das Novas Maravilhas, está localizado no:",
        options: [
            "Monte Everest",
            "Monte Fuji",
            "Monte Corcovado",
            "Monte Roraima"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    answered = false;
    const questionElement = document.getElementById('question');
    const optionsContainer = document.getElementById('options-container');
    const feedbackElement = document.getElementById('feedback');
    const nextButton = document.getElementById('next-btn');

    // Resetar estilos
    feedbackElement.style.display = 'none';
    nextButton.style.display = 'none';
    optionsContainer.innerHTML = '';

    // Atualizar progresso
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Exibir questão atual
    questionElement.textContent = `${currentQuestion + 1}. ${questions[currentQuestion].question}`;

    // Exibir opções
    questions[currentQuestion].options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => checkAnswer(index));
        optionsContainer.appendChild(optionElement);
    });
}

function checkAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const correctIndex = questions[currentQuestion].correct;
    const options = document.querySelectorAll('.option');
    const feedbackElement = document.getElementById('feedback');
    const nextButton = document.getElementById('next-btn');

    // Destacar resposta correta e incorreta
    options[correctIndex].classList.add('correct');

    if (selectedIndex === correctIndex) {
        score++;
        document.getElementById('score').textContent = score;
        feedbackElement.textContent = "Correto! Parabéns!";
        feedbackElement.classList.add('correct');
        feedbackElement.classList.remove('incorrect');
    } else {
        options[selectedIndex].classList.add('incorrect');
        feedbackElement.textContent = `Incorreto. A resposta certa é: ${questions[currentQuestion].options[correctIndex]}`;
        feedbackElement.classList.add('incorrect');
        feedbackElement.classList.remove('correct');
    }

    feedbackElement.style.display = 'block';
    nextButton.style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';

    const resultElement = document.getElementById('result');
    const percentage = (score / questions.length) * 100;

    if (percentage >= 80) {
        resultElement.textContent = `Parabéns! Você acertou ${score} de ${questions.length} (${percentage.toFixed(0)}%)`;
    } else if (percentage >= 50) {
        resultElement.textContent = `Bom trabalho! Você acertou ${score} de ${questions.length} (${percentage.toFixed(0)}%)`;
    } else {
        resultElement.textContent = `Você acertou ${score} de ${questions.length} (${percentage.toFixed(0)}%). Continue estudando!`;
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('score').textContent = '0';
    document.getElementById('end-screen').style.display = 'none';
    document.getElementById('start-screen').style.display = 'block';
}
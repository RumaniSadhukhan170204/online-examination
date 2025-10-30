
const exams = [
    {
        id: 1,
        name: "Math Exam",
        questions: [
            { question: "What is 2 + 2?", options: ["3", "4", "5"], correct: 1 },
            { question: "What is 3 * 3?", options: ["6", "7", "9"], correct: 2 },
        ]
    },
    {
        id: 2,
        name: "Science Exam",
        questions: [
            { question: "What is the chemical symbol for water?", options: ["H2O", "CO2", "O2"], correct: 0 },
            { question: "What is the boiling point of water?", options: ["100°C", "90°C", "110°C"], correct: 0 },
        ]
    }
];

const users = [
    { username: "student", password: "password123" }
];

let currentUser = null;
let currentExam = null;

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        showExamList();
    } else {
        document.getElementById("error-message").textContent = "Invalid username or password.";
    }
}

function showExamList() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("examListPage").style.display = "block";

    const examListElement = document.getElementById("examList");
    examListElement.innerHTML = "";
    exams.forEach(exam => {
        const li = document.createElement("li");
        li.textContent = exam.name;
        li.onclick = () => startExam(exam);
        examListElement.appendChild(li);
    });
}

function startExam(exam) {
    currentExam = exam;
    document.getElementById("examTitle").textContent = exam.name;
    document.getElementById("examListPage").style.display = "none";
    document.getElementById("examPage").style.display = "block";

    const questionsElement = document.getElementById("questions");
    questionsElement.innerHTML = "";

    exam.questions.forEach((question, index) => {
        const questionDiv = document.createElement("div");
        questionDiv.classList.add("question");
        questionDiv.innerHTML = `
            <p>${index + 1}. ${question.question}</p>
            ${question.options.map((option, i) => `
                <label>
                    <input type="radio" name="q${index}" value="${i}" /> ${option}
                </label><br>
            `).join('')}
        `;
        questionsElement.appendChild(questionDiv);
    });
}

function submitExam() {
    let score = 0;

    currentExam.questions.forEach((question, index) => {
        const selectedOption = document.querySelector(`input[name="q${index}"]:checked`);
        if (selectedOption && parseInt(selectedOption.value) === question.correct) {
            score++;
        }
    });

    alert(`Exam submitted! Your score: ${score} / ${currentExam.questions.length}`);
    document.getElementById("examPage").style.display = "none";
    showExamList();
}

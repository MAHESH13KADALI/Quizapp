const questions = [
    {
        question: "Which of the following is an example of supervised learning?",
        answers:[
            {text:"K-Means Clustering",correct: false},
            {text:"Linear Regression ",correct: true},
            {text:" Principal Component Analysis",correct: false},
            {text:"Apriori Algorithm",correct: false},
            
        ]
    },
    {
        question: "What is the main goal of an unsupervised learning algorithm?",
        answers:[
            {text:"Predict future values",correct: false},
            {text:"Classify labeled data",correct: false},
            {text:"Find hidden patterns in data",correct: true},
            {text:" Minimize classification error",correct: false},
            
        ]
    },
    {
        question: "Which of these is a type of classification algorithm?",
        answers:[
            {text:"Decision Tree",correct: true},
            {text:"K-Means",correct: false},
            {text:" PCA",correct: false},
            {text:"Apriori",correct: false},
            
        ]
    },
    {
        question: "In a confusion matrix, which metric represents the proportion of correctly predicted positive cases?",
        answers:[
            {text:"Recall",correct: true},
            {text:" Precision",correct: false},
            {text:" F1-score",correct: false},
            {text:"Accuracy",correct: false},
            
        ]
    },
    {
        question: "Which activation function is commonly used in the hidden layers of neural networks?",
        answers:[
            {text:"ReLU ",correct: true},
            {text:"Sigmoid only",correct: false},
            {text:" Step Function",correct: false},
            {text:"Softmax only",correct: false},
            
        ]
    },
    {
        question: "What is the main drawback of the k-Nearest Neighbors (k-NN) algorithm?",
        answers:[
            {text:"It requires a large amount of labeled data",correct: true},
            {text:"It can’t handle numeric features",correct: false},
            {text:"It doesn’t work with Euclidean distance",correct: false},
            {text:"It can only classify binary outcomes",correct: false},
            
        ]
    },
    {
        question: " Which of the following techniques is used for reducing overfitting in decision trees?",
        answers:[
            {text:"Bagging",correct: true},
            {text:"Min-max scaling",correct: false},
            {text:"Feature encoding",correct: false},
            {text:"Normalization",correct: false},
            
        ]
    },
    {
        question: "What does PCA (Principal Component Analysis) primarily do?",
        answers:[
            {text:"Feature scaling",correct: false},
            {text:"Feature selection",correct: false},
            {text:"Dimensionality reduction",correct: true},
            {text:"Data balancing",correct: false},
            
        ]
    },
    {
        question: "In gradient descent, what happens when the learning rate is too high?",
        answers:[
            {text:"Convergence becomes faster without error",correct: false},
            {text:"The model may overshoot the minimum",correct: true},
            {text:"The model will always underfit",correct: false},
            {text:"No effect on training",correct: false},
            
        ]
    },
    {
        question: "Which of these is a measure of how well a regression model fits the data?",
        answers:[
            {text:"F1-score",correct: false},
            {text:"R² score",correct: true},
            {text:"Precision",correct: false},
            {text:"Recall",correct: false},
            
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionsIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionsIndex =0;
    score=0;
    nextButton.innerHTML="NEXT";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionsIndex];
    let questionNo = currentQuestionsIndex + 1;
    questionElement.innerHTML=questionNo+"."+ currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML= answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
        
    });
}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;

    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");

        }
        button.disabled=true;
    });
    nextButton.style.display="block";
}
function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="collect your participation Certificate";
    nextButton.style.display="block";
     nextButton.onclick = () => {
        window.location.href = "certificate.html";
     };
}
function handleNextButton(){
    currentQuestionsIndex++;
    if(currentQuestionsIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();

    }
}


nextButton.addEventListener("click",()=>{
    if(currentQuestionsIndex<questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});

startQuiz();

const questions = [

{
question: "What is the capital of India?",
answers: ["Mumbai","New Delhi","Kolkata","Chennai"],
correct: 1
},

{
question: "Which planet is known as Red Planet?",
answers: ["Earth","Mars","Jupiter","Venus"],
correct: 1
},

{
question: "Who wrote the National Anthem of India?",
answers: ["Mahatma Gandhi","Rabindranath Tagore","Subhash Chandra Bose","Nehru"],
correct: 1
},

{
question: "Which is the largest ocean in the world?",
answers: ["Indian Ocean","Pacific Ocean","Atlantic Ocean","Arctic Ocean"],
correct: 1
},

{
question: "How many continents are there?",
answers: ["5","6","7","8"],
correct: 2
},

{
question: "Who is known as the Father of Computer?",
answers: ["Albert Einstein","Charles Babbage","Isaac Newton","Bill Gates"],
correct: 1
},

{
question: "Which country invented paper?",
answers: ["India","China","Egypt","USA"],
correct: 1
},

{
question: "Which is the longest river in the world?",
answers: ["Amazon","Nile","Ganga","Yangtze"],
correct: 1
},

{
question: "What is the currency of Japan?",
answers: ["Won","Yuan","Yen","Dollar"],
correct: 2
},

{
question: "Who discovered gravity?",
answers: ["Galileo","Newton","Tesla","Darwin"],
correct: 1
},

{
question: "Which gas do plants absorb?",
answers: ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],
correct: 2
},

{
question: "Which is the smallest continent?",
answers: ["Europe","Australia","Antarctica","Africa"],
correct: 1
},

{
question: "What is H2O?",
answers: ["Oxygen","Hydrogen","Water","Salt"],
correct: 2
},

{
question: "Which country is famous for Eiffel Tower?",
answers: ["Italy","France","Germany","Spain"],
correct: 1
},

{
question: "Which is the fastest land animal?",
answers: ["Lion","Tiger","Cheetah","Horse"],
correct: 2
},

{
question: "How many states are there in India?",
answers: ["28","29","30","27"],
correct: 0
},

{
question: "Which is the largest desert in the world?",
answers: ["Sahara","Thar","Arabian","Gobi"],
correct: 0
},

{
question: "Which planet has rings?",
answers: ["Earth","Saturn","Mars","Mercury"],
correct: 1
},

{
question: "Who painted Mona Lisa?",
answers: ["Van Gogh","Leonardo da Vinci","Picasso","Michelangelo"],
correct: 1
},

{
question: "Which is the national animal of India?",
answers: ["Lion","Elephant","Tiger","Peacock"],
correct: 2
}

];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");

function loadQuestion(){

nextBtn.style.display="none";
answersEl.innerHTML="";

let q = questions[currentQuestion];

questionEl.style.opacity = 0;

setTimeout(()=>{
questionEl.innerText=q.question;
questionEl.style.opacity=1;
},200);

progress.innerText=`${currentQuestion+1} / ${questions.length}`;

q.answers.forEach((answer,index)=>{

const btn=document.createElement("button");
btn.classList.add("answer-btn");
btn.innerText=answer;

btn.onclick=()=>selectAnswer(btn,index);

answersEl.appendChild(btn);

});
}

function selectAnswer(button,index){

const buttons=document.querySelectorAll(".answer-btn");
buttons.forEach(btn=>btn.disabled=true);

let correctIndex=questions[currentQuestion].correct;

if(index===correctIndex){
button.classList.add("correct");
score++;
}else{
button.classList.add("wrong");
buttons[correctIndex].classList.add("correct");
}

nextBtn.style.display="inline-block";
nextBtn.style.animation="pop 0.4s ease";
}

nextBtn.onclick=()=>{

currentQuestion++;

if(currentQuestion<questions.length){
loadQuestion();
}else{
showResult();
}

};

function showResult(){

document.querySelector(".quiz-box").style.display="none";

const resultBox=document.getElementById("resultBox");
resultBox.style.display="block";
resultBox.style.animation="fadeIn 0.6s ease";

document.getElementById("scoreNumber")
.innerText=`${score}/${questions.length}`;

let percent=Math.round((score/questions.length)*100);
let wrong = questions.length - score;

document.getElementById("percentage")
.innerText=`${percent}%`;

document.getElementById("message").innerText =
`Correct: ${score} | Wrong: ${wrong}
${percent>70 ? "Excellent Work Ayan"
: percent>40 ? "Good Try Ayan"
: "Need Practice "}`;
}

function restartQuiz(){
location.reload();
}

loadQuestion();
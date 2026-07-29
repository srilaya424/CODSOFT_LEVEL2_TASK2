const questions = [
{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Multi Language",
"Home Text Markup Language"
],
answer:0
},
{
question:"Which language is used for styling web pages?",
options:[
"HTML",
"CSS",
"Java",
"Python"
],
answer:1
},
{
question:"Which language is used for web interactivity?",
options:[
"JavaScript",
"C++",
"Python",
"SQL"
],
answer:0
},
{
question:"Which tag is used to create a hyperlink?",
options:[
"<a>",
"<p>",
"<img>",
"<div>"
],
answer:0
},
{
question:"Which property changes text color in CSS?",
options:[
"background",
"font-color",
"color",
"text-style"
],
answer:2
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.querySelectorAll(".option");
const progress = document.getElementById("progressBar");
const qno = document.getElementById("questionNumber");

function loadQuestion(){

question.innerHTML = questions[currentQuestion].question;

qno.innerHTML =
"Question " + (currentQuestion+1) + " of " + questions.length;

for(let i=0;i<4;i++){
options[i].innerHTML = questions[currentQuestion].options[i];
options[i].onclick = function(){

if(i==questions[currentQuestion].answer){
score++;
}

nextQuestion();

};

}

progress.style.width =
((currentQuestion+1)/questions.length)*100+"%";

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}
else{

localStorage.setItem("score",score);

window.location.href="results.html";

}

}

loadQuestion();


// Timer

let time = 600;

const timer = document.getElementById("time");

setInterval(function(){

let minutes = Math.floor(time/60);
let seconds = time%60;

timer.innerHTML=
minutes+":"+(seconds<10?"0":"")+seconds;

time--;

if(time<0){

window.location.href="results.html";

}

},1000);
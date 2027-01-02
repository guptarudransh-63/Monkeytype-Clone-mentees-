
let sentences = [
    "welcome to type master",
    "practice makes a person perfect",
    "javascript is fun to learn",
    "consistency is the key to success",
    "coding improves problem solving skills",
    "small steps every day lead to big results",
    "the quick brown fox jumps over the lazy dog",
    "good things take time so keep going",
    "reading code is as important as writing it",
    "every expert was once a beginner"
];

let allLetters = [];       //all the letter spans on the page
let timer = 30;            //length of the test in seconds
let timeLeft = 30;
let timerInterval = null;
let testStarted = false;



const wordContainer = document.getElementById("word-container");
const inputField = document.getElementById("input-field");
const resultSection = document.getElementById("result-section");
const themeSelect = document.getElementById("theme");

// Short helper to change the text of an element
function setText(id, text){
    document.getElementById(id).textContent = text;
}


function loadNewText(){

    //join random sentences until there is enough text for the chosen time
    let text = "";

    while (text.length < timer * 10) {
        const randomIndex = Math.floor(Math.random() * sentences.length);
        text += sentences[randomIndex] + " ";
    }

    text = text.trim();

    //remove the old letters, then make one span for each character
    wordContainer.innerHTML = "";

    for (const character of text){
        const span = document.createElement("span");
        span.classList.add("letter");
        span.textContent = character;
        wordContainer.appendChild(span);
    }

    //the letters are new, so select them again
    allLetters = document.querySelectorAll(".letter");
    updateLetterDetails("");
}



// Checks every letter again each time, so Backspace and empty input just work
function updateLetterDetails(input){

    for (let i = 0; i < allLetters.length; i++){
        const letter = allLetters[i];
        letter.classList.remove("correct", "incorrect", "current");

        if (i < input.length) {
            if (input[i] === letter.textContent){
                letter.classList.add("correct");
            } 
            else{
                letter.classList.add("incorrect");
            }
        }
    }

    //only move .current if there is a letter left (prevents the TypeError)
    if (input.length < allLetters.length){
        const currentLetter = allLetters[input.length];
        currentLetter.classList.add("current");

        //scroll so the current line stays visible (one line is 50px)
        wordContainer.scrollTop = currentLetter.offsetTop - 60;
    }
}



function startTimer(){
    //start only once
    if(testStarted) return;
    testStarted = true;

    timerInterval = setInterval(function(){

        timeLeft--;
        setText("timer", timeLeft);
        setText("wpm", calculateWPM(countCorrect()));

        if (timeLeft === 0){
            endTest();
        }
    }, 1000);
}


function countCorrect(){
    return document.querySelectorAll(".correct").length;
}

// 5 characters count as one word
function calculateWPM(characters){

    const secondsUsed = timer - timeLeft;
    if (secondsUsed === 0) return 0;

    const minutes = secondsUsed/60;
    return Math.round(characters/5/minutes);
}

function calculateAccuracy(){

    const typed = inputField.value.length;
    if (typed === 0) return 100;

    return Math.round(countCorrect() / typed * 100);
}

function endTest(){
    clearInterval(timerInterval);
    inputField.disabled = true;
    calculateResults();
    resultSection.style.display = "block";
}


function resetTest(){

    clearInterval(timerInterval);
    testStarted = false;
    timeLeft = timer;

    setText("timer", timer);
    setText("wpm", 0);
    setText("accuracy", "100%");
    resultSection.style.display = "none";

    inputField.value = "";
    inputField.disabled = false;

    loadNewText();
    inputField.focus();
}

function changeTimeMode(seconds){

    timer = seconds;

    // Highlight the chosen button
    document.querySelectorAll(".time-btn").forEach(button => {
        button.classList.toggle("active", Number(button.dataset.time) === timer);
    });

    resetTest();
}


function calculateResults(){

    const typed = inputField.value.length;
    const correct = countCorrect();
    const netWpm = calculateWPM(correct);

    setText("netWpm", netWpm);                  // only correct characters
    setText("rawWpm", calculateWPM(typed));     // everything typed
    setText("finalAccuracy", calculateAccuracy() + "%");
    setText("correctChars", correct);
    setText("incorrectChars", typed - correct);
    setText("best", savePersonalBest(netWpm));
}

// Each time mode has its own best score, saved as "best15", "best30" ...
function savePersonalBest(wpm){
    const oldBest = Number(localStorage.getItem("best" + timer));
    const newBest = Math.max(oldBest, wpm);
    localStorage.setItem("best" + timer, newBest);
    return newBest;
}

function changeTheme(theme){
    document.body.className = theme;
    themeSelect.value = theme;
    localStorage.setItem("theme", theme);
}

//eveent listeners

inputField.addEventListener("input", function() {

    startTimer();
    updateLetterDetails(inputField.value);
    setText("accuracy", calculateAccuracy() + "%");

    //fnished the whole text before the time ran out
    if (inputField.value.length >= allLetters.length) {
        endTest();
    }
});

//brighten the text when the input is focused, dim it when it is not
inputField.addEventListener("focus", function(){
    wordContainer.classList.add("focused");
});

inputField.addEventListener("blur", function(){
    wordContainer.classList.remove("focused");
});

document.getElementById("resetBtn").addEventListener("click", resetTest);

document.querySelectorAll(".time-btn").forEach(button => {
    button.addEventListener("click", function() {
        changeTimeMode(Number(button.dataset.time));
    });
});

themeSelect.addEventListener("change", function(){
    changeTheme(themeSelect.value);
});

document.addEventListener("DOMContentLoaded", function(){
    changeTheme(localStorage.getItem("theme") || "dark");
    changeTimeMode(30);
});

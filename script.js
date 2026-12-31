
// ==================================
// GLOBAL VARIABLES
// ==================================

let allLetters = [];

let timer = 30;

let timeLeft = 30;

let timerInterval = null;

let testStarted = false;

let testFinished = false;

let selectedMode = "time";

let words = [
    "Welcome to Type Master",
    "Practice makes a person perfect",
    "JavaScript is fun to learn",
    "Consistency is the key to success",
    "Coding improves problem solving skills"
];


// ==================================
// DOM ELEMENTS
// ==================================

const wordContainer = document.getElementById("word-container");

const inputField = document.getElementById("input-field");


// ==================================
// TASK 1: DYNAMIC WORD RENDERING
// ==================================

function loadNewText() {

    // TODO: Select a random sentence
    // TODO: Clear previous letters
    // TODO: Split sentence into characters
    // TODO: Create span for each character
    // TODO: Add letter class
    // TODO: Append spans to container
    // TODO: Add current class to first letter
    // TODO: Update allLetters

}


// ==================================
// TASK 2: TRACK TYPING
// ==================================

function updateLetterDetails(input) {

    // TODO: Read each typed character
    // TODO: Compare with expected character
    // TODO: Add correct class
    // TODO: Add incorrect class
    // TODO: Remove old classes when backspacing
    // TODO: Move current class
    // TODO: Handle empty input
    // TODO: Prevent out-of-bounds errors

}


// ==================================
// TASK 3: TIMER
// ==================================

function startTimer() {

    // TODO: Start only once
    // TODO: Use setInterval()
    // TODO: Decrease timeLeft every second
    // TODO: Update timer display
    // TODO: Stop at zero
    // TODO: Call endTest()

}


// ==================================
// TASK 4: CALCULATE WPM
// ==================================

function calculateWPM() {

    // TODO: Count correctly typed characters
    // TODO: Convert characters into words
    // TODO: Calculate words per minute
    // TODO: Update WPM display

}


// ==================================
// TASK 5: CALCULATE ACCURACY
// ==================================

function calculateAccuracy() {

    // TODO: Count correct characters
    // TODO: Count total typed characters
    // TODO: Calculate accuracy percentage
    // TODO: Update accuracy display

}


// ==================================
// TASK 6: END TEST
// ==================================

function endTest() {

    // TODO: Stop timer
    // TODO: Disable input
    // TODO: Calculate final statistics
    // TODO: Display results section

}


// ==================================
// TASK 7: RESET TEST
// ==================================

function resetTest() {

    // TODO: Clear input field
    // TODO: Stop previous timer
    // TODO: Reset timer values
    // TODO: Reset WPM and accuracy
    // TODO: Hide results
    // TODO: Load new text
    // TODO: Enable input

}


// ==================================
// TASK 8: CHANGE TIME MODE
// ==================================

function changeTimeMode(seconds) {

    // TODO: Update selected time
    // TODO: Update timer
    // TODO: Reset test

}


// ==================================
// TASK 9: DETAILED RESULTS
// ==================================

function calculateResults() {

    // TODO: Calculate raw WPM
    // TODO: Calculate net WPM
    // TODO: Calculate correct characters
    // TODO: Calculate incorrect characters
    // TODO: Calculate extra characters
    // TODO: Calculate consistency
    // TODO: Display all results

}


// ==================================
// TASK 10: PERSONAL BEST
// ==================================

function savePersonalBest(wpm) {

    // TODO: Read previous best from localStorage
    // TODO: Compare current WPM
    // TODO: Save new best if higher

}


// ==================================
// EVENT LISTENERS
// ==================================


// Input event
inputField.addEventListener("input", function() {

    // TODO: Start timer on first keystroke
    // TODO: Call updateLetterDetails()
    // TODO: Update WPM and accuracy

});


// Keyboard event
inputField.addEventListener("keydown", function(event) {

    // TODO: Handle Backspace
    // TODO: Handle Escape
    // TODO: Handle Tab + Enter shortcut

});


// Reset button
document.getElementById("resetBtn")
    .addEventListener("click", resetTest);


// Time mode buttons
document.querySelectorAll(".time-btn").forEach(button => {

    button.addEventListener("click", function() {

        // TODO: Get selected time from data-time
        // TODO: Call changeTimeMode()

    });

});


// Focus event
inputField.addEventListener("focus", function() {

    // TODO: Highlight typing area

});


// Blur event
inputField.addEventListener("blur", function() {

    // TODO: Remove focus styling

});


// Page initialization
document.addEventListener("DOMContentLoaded", function() {

    // TODO: Load initial text
    // TODO: Set initial timer
    // TODO: Focus input field

});

let firstNumber = null;
let secondNumber = null;
let resetNext = false;


function appendToDisplay(num) {
    const display = document.getElementById("display");
    if (resetNext) {
        display.value = "";
        resetNext = false;


    }
    display.value += num;

}

function appendDot() {
    const display = document.getElementById("display");
    if (!display.value.includes(".")) {
        display.value += ".";

    }

}

function clearDisplay() {
    document.getElementById("display").value = "";
    firstNumber = null;
    operator = null;
    secondNumber = null;


}


function setOperator(op) {
    const display = document.getElementById("display");
    if (display.value === "") return;

    firstNumber = parseFloat(display.value);
    operator = op;
    resetNext = true;

}

function calculate() {
    const display = document.getElementById("display");
    if (operator === null || display.value === "") return;

    secondNumber = parseFloat(display.value);

    let result = 0;

    if (operator === "+") result = add(firstNumber, secondNumber);
    else if (operator === "_") result = subtract(firstNumber, secondNumber);
    else if (operator === "*") result = multiply(firstNumber, secondNumber);
    else if (operator === "/") result = divide(firstNumber, secondNumber);

    display.value = result;
    firstNumber = result;
    operator = null;
    resetNext = true;

}


//Arithmetic function

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? "Error" : a / b; }

//square and cube

function calculateSquare() {

    const display = document.getElementById("display");
    const n = parseFloat(display.value);

    if (!isNaN(n)) {
        display.value = n * n;
        resetNext = true;

    }
}

function calculateCube() {
    const display = document.getElementById("display");
    const n = parseFloat(display.value);

    if (!isNaN(n)) {
        display.value = n * n * n;
        resetNext = true;

    }
}
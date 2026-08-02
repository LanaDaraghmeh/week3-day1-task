const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");
let currentNumber = "";
let previousNumber = "";
let operation = "";

function updateDisplay() {
    currentOperand.textContent = currentNumber || "0";
    if (previousNumber && operation) {
        previousOperand.textContent =
            previousNumber + " " + operation;
    } else {
        previousOperand.textContent = "";
    }
}
function appendNumber(number) {
    if (number === "." && currentNumber.includes(".")) {
        return;
    }
    currentNumber += number;
    updateDisplay();
}
function chooseOperation(op) {
    if (currentNumber === "") {
        return;
    }
    previousNumber = currentNumber;
    operation = op;
    currentNumber = "";
    updateDisplay();
}
function calculate() {
    const firstNumber = Number(previousNumber);
    const secondNumber = Number(currentNumber);
    if (previousNumber === "" || currentNumber === "") {
        return;
    }
    let result;
    if (operation === "+") {
        result = firstNumber + secondNumber;
    }
    else if (operation === "-") {
        result = firstNumber - secondNumber;
    }
    else if (operation === "*") {
        result = firstNumber * secondNumber;
    }
    else if (operation === "÷") {
        if (secondNumber === 0) {
            currentNumber = "Error";
            previousNumber = "";
            operation = "";
            updateDisplay();
            return;
        }
        result = firstNumber / secondNumber;
    }
    currentNumber = result.toString();
    previousNumber = "";
    operation = "";
    updateDisplay();
}
function clearCalculator() {
    currentNumber = "";
    previousNumber = "";
    operation = "";
    updateDisplay();
}
function deleteNumber() {
    currentNumber = currentNumber.slice(0, -1);
    updateDisplay();
}
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});
document.querySelectorAll("[data-operation]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });
});

const equalButton = document.querySelector('[data-action="calculate"]');
equalButton.addEventListener("click", calculate);

const clearButton = document.querySelector('[data-action="clear"]');
clearButton.addEventListener("click", clearCalculator);

const deleteButton = document.querySelector('[data-action="delete"]');
deleteButton.addEventListener("click", deleteNumber);

updateDisplay();
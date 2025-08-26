let historyDisplay = document.getElementById("history");
let resultDisplay = document.getElementById("result");
let currentInput = "";

function appendNumber(num) {
  currentInput += num;
  historyDisplay.innerText = currentInput;
}

function appendOperator(op) {
  if (currentInput === "") return;

  // last char check (operator double na lage)
  const lastChar = currentInput.slice(-1);
  if ("+-*/.%".includes(lastChar)) {
    currentInput = currentInput.slice(0, -1);
  }

  currentInput += op;
  historyDisplay.innerText = currentInput;
}

function clearAll() {
  currentInput = "";
  historyDisplay.innerText = "";
  resultDisplay.innerText = "0";
}

function clearEntry() {
  currentInput = "";
  historyDisplay.innerText = "";
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  historyDisplay.innerText = currentInput;
}

function calculate() {
  try {
    // replace ÷ × with / *
    let expression = currentInput.replace(/÷/g, "/").replace(/×/g, "*");

    // eval safely
    let result = eval(expression);
    if (result === undefined) result = "0";

    resultDisplay.innerText = result;
  } catch (error) {
    resultDisplay.innerText = "Error";
  }
}

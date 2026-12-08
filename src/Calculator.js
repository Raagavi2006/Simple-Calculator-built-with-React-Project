
import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const handleNumber = (value) => {
    if (newNumber) {
      setDisplay(value);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  const handleOperator = (op) => {
    setPrevious(parseFloat(display));
    setOperator(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (previous === null || operator === null) return;

    const current = parseFloat(display);
    let result;

    switch (operator) {
      case "+":
        result = previous + current;
        break;
      case "-":
        result = previous - current;
        break;
      case "*":
        result = previous * current;
        break;
      case "/":
        result = current !== 0 ? previous / current : "Error";
        break;
      default:
        return;
    }

    setDisplay(String(result));
    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <h2>Calculator</h2>

        <div className="display">{display}</div>

        <div className="buttons">
          <button className="clear" onClick={clear}>C</button>
          <button onClick={() => handleOperator("/")}>/</button>
          <button onClick={() => handleOperator("*")}>*</button>
          <button onClick={() => handleOperator("-")}>-</button>

          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>
          <button onClick={() => handleOperator("+")}>+</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>
          <button className="equal" onClick={calculate}>=</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>
          <button onClick={handleDecimal}>.</button>

          <button className="zero" onClick={() => handleNumber("0")}>0</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
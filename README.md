# Ex04 – Simple Calculator Using React.js

## Date: 14-03-2026

## Name:
## Reg No:

## AIM

To develop a Simple Calculator using React.js with a clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM

### STEP 1
Create a React application.

### STEP 2
Open the terminal and execute the following commands:

- `npx create-react-app simple-calculator`
- `cd simple-calculator`
- `npm start`

### STEP 3
Inside the `src/` folder, create a new file named `Calculator.js` and define the basic structure of the calculator.

### STEP 4
Design the user interface with a display screen, number buttons (0–9), arithmetic operators (+, -, *, /), clear (C), decimal (.) and equal (=) buttons.

### STEP 5
Create a new file named `Calculator.css` inside the `src/` folder and add the required styling.

### STEP 6
Open `src/App.js` and modify it to import and render the Calculator component.

### STEP 7
Start the development server using `npm start`.

### STEP 8
Open `http://localhost:3000/` in the browser to view the application.

### STEP 9
Test the calculator by entering numbers and performing arithmetic operations.

### STEP 10
Fix styling issues and refine the layout to ensure a responsive user interface.

### STEP 11
Deploy the website.

### STEP 12
Upload the project to GitHub for version control and sharing. Deploy using GitHub Pages for free hosting if required.

## PROGRAM
### Calculator.js
```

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
```
### Calculator.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #e8edf5;
}

.calculator-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.calculator {
  width: 320px;
  padding: 25px;
  background: #1e293b;
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.calculator h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  background: #f8fafc;
  color: #1e293b;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 8px;
  text-align: right;
  font-size: 28px;
  min-height: 65px;
  overflow-x: auto;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  padding: 17px;
  border: none;
  border-radius: 8px;
  background: #334155;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
}

.buttons button:hover {
  background: #475569;
}

.buttons .clear {
  background: #ef4444;
}

.buttons .equal {
  background: #0d9488;
  grid-row: span 2;
}

.buttons .zero {
  grid-column: span 2;
}

@media (max-width: 400px) {
  .calculator {
    width: 90%;
  }
}
```
### App.js
```
import React from "react";
import Calculator from "./Calculator";

const App = () => {
  return (
    <div>
      <Calculator />
    </div>
  );
};

export default App;
```

## OUTPUT

![alt text](<src/Screenshot 2026-12-08 100420.png>)

## RESULT

The program for developing a Simple Calculator using React.js was successfully implemented and executed.
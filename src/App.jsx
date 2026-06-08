import { useState } from "react";
import "./App.css";

const buttons = [
  "C", "DEL", "÷", "×",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "%",
  "0", ".", "=",
];

function App() {
  const [expression, setExpression] = useState("");
  const [output, setOutput] = useState("0");

  const updateExpression = (value) => {
    if (value === "C") {
      setExpression("");
      setOutput("0");
      return;
    }

    if (value === "DEL") {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const sanitized = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/%/g, "/100");

        if (/[^0-9.+\-*/()% ]/.test(sanitized)) {
          setOutput("Error");
          return;
        }

        const result = Function(`"use strict"; return (${sanitized})`)();
        setOutput(`${result}`);
        setExpression(`${result}`);
      } catch {
        setOutput("Error");
      }
      return;
    }

    setExpression((prev) => {
      if (prev === "0" && /[0-9]/.test(value)) return value;
      return prev + value;
    });
  };

  return (
    <div className="app-shell">
      <div className="calculator-card">
        <div className="calculator-header">
          <div>
            <p className="subtle">Glass Calculator</p>
            <h1>Real Type</h1>
          </div>
          <div className="status-badge">Live</div>
        </div>

        <div className="display-panel">
          <div className="expression">{expression || "0"}</div>
          <div className="output">{output}</div>
        </div>

        <div className="button-grid">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={`calc-button ${btn === "=" ? "equals" : ""}`}
              onClick={() => updateExpression(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

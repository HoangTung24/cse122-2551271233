"use strict";

(function () {
  const expressionEl = document.getElementById("calc-expression");
  const resultEl = document.getElementById("calc-result");
  const keypadEl = document.getElementById("calc-keypad");

  let expression = "";
  let justEvaluated = false;

  const OPERATORS = new Set(["+", "−", "×", "÷", "%"]);

  function updateDisplay(resultText, isError) {
    expressionEl.textContent = expression;
    resultEl.textContent = resultText;
    resultEl.classList.toggle("is-error", Boolean(isError));
  }

  function tokenize(rawExpr) {
    const normalized = rawExpr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/\s+/g, "");

    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
      const ch = normalized[i];

      if ((ch >= "0" && ch <= "9") || ch === ".") {
        let numStr = "";
        let dotCount = 0;
        while (
          i < normalized.length &&
          ((normalized[i] >= "0" && normalized[i] <= "9") || normalized[i] === ".")
        ) {
          if (normalized[i] === ".") dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Số thập phân không hợp lệ");
          }
          numStr += normalized[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("Biểu thức không hợp lệ");
        }
        tokens.push({ type: "number", value: Number(numStr) });
        continue;
      }

      if ("+-*/%()".includes(ch)) {
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
  }

  function evaluateExpression(rawExpr) {
    const tokens = tokenize(rawExpr);
    if (tokens.length === 0) {
      return 0;
    }

    let pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      return tokens[pos++];
    }

    function parseExpression() {
      let left = parseTerm();
      while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const right = parseTerm();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (
        peek() &&
        peek().type === "op" &&
        (peek().value === "*" || peek().value === "/" || peek().value === "%")
      ) {
        const op = consume().value;
        const right = parseUnary();
        if ((op === "/" || op === "%") && right === 0) {
          throw new Error("Không thể chia cho 0");
        }
        if (op === "*") left *= right;
        else if (op === "/") left /= right;
        else left %= right;
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const value = parseUnary();
        return op === "-" ? -value : value;
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const token = peek();
      if (!token) {
        throw new Error("Biểu thức chưa hoàn chỉnh");
      }

      if (token.type === "number") {
        consume();
        return token.value;
      }

      if (token.type === "op" && token.value === "(") {
        consume();
        const inner = parseExpression();
        if (!peek() || peek().value !== ")") {
          throw new Error("Thiếu dấu đóng ngoặc");
        }
        consume();
        return inner;
      }

      throw new Error("Biểu thức không hợp lệ");
    }

    const finalValue = parseExpression();
    if (pos < tokens.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    if (!Number.isFinite(finalValue)) {
      throw new Error("Kết quả không xác định");
    }

    return Math.round(finalValue * 1e10) / 1e10;
  }

  function appendValue(value) {
    if (justEvaluated) {
      if (!OPERATORS.has(value)) {
        expression = "";
      }
      justEvaluated = false;
    }

    const lastChar = expression.slice(-1);
    if (OPERATORS.has(value) && OPERATORS.has(lastChar) && value !== "−") {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }

    updateDisplay(expression || "0", false);
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    updateDisplay("0", false);
  }

  function backspace() {
    if (justEvaluated) {
      clearAll();
      return;
    }
    expression = expression.slice(0, -1);
    updateDisplay(expression || "0", false);
  }

  function calculate() {
    if (!expression.trim()) {
      updateDisplay("0", false);
      return;
    }

    try {
      const value = evaluateExpression(expression);
      const formatted = String(value);
      updateDisplay(formatted, false);
      expression = formatted;
      justEvaluated = true;
    } catch (err) {
      updateDisplay(err.message || "Lỗi cú pháp", true);
      justEvaluated = true;
    }
  }

  keypadEl.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "backspace") {
      backspace();
    } else if (action === "equals") {
      calculate();
    } else if (value) {
      appendValue(value);
    }
  });

  document.addEventListener("keydown", function (event) {
    const key = event.key;
    if ((key >= "0" && key <= "9") || key === "." || key === "(" || key === ")" || key === "%") {
      event.preventDefault();
      appendValue(key);
    } else if (key === "+") {
      event.preventDefault();
      appendValue("+");
    } else if (key === "-") {
      event.preventDefault();
      appendValue("−");
    } else if (key === "*") {
      event.preventDefault();
      appendValue("×");
    } else if (key === "/") {
      event.preventDefault();
      appendValue("÷");
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Backspace") {
      event.preventDefault();
      backspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      event.preventDefault();
      clearAll();
    }
  });

  updateDisplay("0", false);
})();

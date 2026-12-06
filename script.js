// Lấy các phần tử DOM từ giao diện (khi chạy trên trình duyệt)
const expressionEl = typeof document !== "undefined" ? document.getElementById("expression") : null;
const resultEl = typeof document !== "undefined" ? document.getElementById("result") : null;
const keypadEl = typeof document !== "undefined" ? document.querySelector(".keypad") : null;

// Trạng thái hiện tại của máy tính
let currentExpression = "";
let lastResult = null;
let justEvaluated = false;

const OPERATORS = ["+", "-", "*", "/"];

// --- 1. Các hàm xử lý 4 phép tính cơ bản ---

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Không thể chia cho 0");
  }
  return a / b;
}

// --- 2. Các hàm tách biểu thức và tính toán (KHÔNG dùng eval) ---

/**
 * Chuyển chuỗi biểu thức thành danh sách số và toán tử.
 * Hỗ trợ số thập phân và số âm ở đầu biểu thức hoặc sau toán tử (ví dụ: -5 + 3).
 */
function tokenize(expression) {
  const tokens = [];
  let index = 0;

  while (index < expression.length) {
    const ch = expression[index];

    if (ch === " ") {
      index++;
      continue;
    }

    // Kiểm tra xem dấu '-' có phải dấu âm của một số hay không
    const prevToken = tokens[tokens.length - 1];
    const isUnaryMinus =
      ch === "-" &&
      (tokens.length === 0 || OPERATORS.includes(prevToken));

    if (isDigitOrDot(ch) || isUnaryMinus) {
      let numStr = "";

      if (isUnaryMinus) {
        numStr += "-";
        index++;
      }

      let dotCount = 0;
      let digitCount = 0;

      while (index < expression.length && isDigitOrDot(expression[index])) {
        const currentChar = expression[index];
        if (currentChar === ".") {
          dotCount++;
          if (dotCount > 1) {
            throw new Error("Biểu thức không hợp lệ");
          }
        } else {
          digitCount++;
        }
        numStr += currentChar;
        index++;
      }

      if (digitCount === 0) {
        throw new Error("Biểu thức không hợp lệ");
      }

      const numValue = Number(numStr);
      if (Number.isNaN(numValue)) {
        throw new Error("Biểu thức không hợp lệ");
      }

      tokens.push(numValue);
      continue;
    }

    if (OPERATORS.includes(ch)) {
      // Không cho phép 2 toán tử đứng cạnh nhau (trừ dấu âm đã xử lý ở trên)
      if (tokens.length === 0 || OPERATORS.includes(prevToken)) {
        throw new Error("Biểu thức không hợp lệ");
      }
      tokens.push(ch);
      index++;
      continue;
    }

    throw new Error("Biểu thức không hợp lệ");
  }

  // Biểu thức không được kết thúc bằng một toán tử
  if (tokens.length === 0 || OPERATORS.includes(tokens[tokens.length - 1])) {
    throw new Error("Biểu thức không hợp lệ");
  }

  return tokens;
}

function isDigitOrDot(ch) {
  return (ch >= "0" && ch <= "9") || ch === ".";
}

/**
 * Tính giá trị biểu thức theo thứ tự ưu tiên:
 * Bước 1: Tính nhân (*) và chia (/) từ trái sang phải.
 * Bước 2: Tính cộng (+) và trừ (-) từ trái sang phải.
 */
function evaluateExpression(expression) {
  const tokens = tokenize(expression);

  // Bước 1: Xử lý phép nhân và phép chia trước
  const afterMulDiv = [];
  let i = 0;

  while (i < tokens.length) {
    const token = tokens[i];
    if (token === "*" || token === "/") {
      const left = afterMulDiv.pop();
      const right = tokens[i + 1];
      const computed =
        token === "*" ? multiply(left, right) : divide(left, right);
      afterMulDiv.push(computed);
      i += 2;
    } else {
      afterMulDiv.push(token);
      i++;
    }
  }

  // Bước 2: Xử lý phép cộng và phép trừ
  let finalResult = afterMulDiv[0];
  for (let j = 1; j < afterMulDiv.length; j += 2) {
    const operator = afterMulDiv[j];
    const nextNumber = afterMulDiv[j + 1];

    if (operator === "+") {
      finalResult = add(finalResult, nextNumber);
    } else if (operator === "-") {
      finalResult = subtract(finalResult, nextNumber);
    }
  }

  if (!Number.isFinite(finalResult)) {
    throw new Error("Kết quả vượt quá giới hạn");
  }

  // Làm tròn sai số dấu phẩy động (ví dụ: 0.1 + 0.2 = 0.3)
  return parseFloat(finalResult.toPrecision(12));
}

// --- 3. Các hàm cập nhật giao diện ---

function formatExpressionForDisplay(expr) {
  return expr
    .replace(/\*/g, " × ")
    .replace(/\//g, " ÷ ")
    .replace(/\+/g, " + ")
    .replace(/(?<=[\d.])-/g, " - ")
    .replace(/\s+/g, " ")
    .trim();
}

function updateDisplay(resultText = null, isError = false) {
  expressionEl.textContent = formatExpressionForDisplay(currentExpression);

  resultEl.classList.toggle("is-error", isError);
  if (resultText !== null) {
    resultEl.textContent = resultText;
  } else {
    resultEl.textContent = currentExpression === "" ? "0" : formatExpressionForDisplay(currentExpression);
  }
}

// --- 4. Xử lý nhập liệu từ người dùng ---

function getCurrentNumberSegment() {
  const parts = currentExpression.split(/[+\-*/]/);
  return parts[parts.length - 1];
}

function appendNumber(digit) {
  if (justEvaluated) {
    currentExpression = "";
    justEvaluated = false;
  }

  if (digit === ".") {
    const currentSegment = getCurrentNumberSegment();
    // Không cho phép nhập 2 dấu chấm trong cùng một số
    if (currentSegment.includes(".")) {
      return;
    }
    // Nếu bắt đầu bằng dấu chấm thì tự thêm số 0 phía trước (ví dụ: .5 -> 0.5)
    if (currentSegment === "") {
      currentExpression += "0.";
      updateDisplay();
      return;
    }
  }

  // Tránh nhập nhiều số 0 thừa ở đầu một số nguyên (ví dụ: 007 -> 7)
  const currentSegment = getCurrentNumberSegment();
  if (currentSegment === "0" && digit !== ".") {
    currentExpression = currentExpression.slice(0, -1) + digit;
  } else {
    currentExpression += digit;
  }

  updateDisplay();
}

function appendOperator(op) {
  if (justEvaluated) {
    if (lastResult !== null) {
      currentExpression = String(lastResult);
    } else {
      currentExpression = "";
    }
    justEvaluated = false;
  }

  // Cho phép bắt đầu bằng dấu '-' để nhập số âm (ví dụ: -5 + 3)
  if (currentExpression === "") {
    if (op === "-") {
      currentExpression = "-";
      updateDisplay();
    } else {
      updateDisplay("0", false);
    }
    return;
  }

  // Nếu chỉ mới có dấu '-' ở đầu và người dùng nhấn toán tử khác, không cho đổi
  if (currentExpression === "-") {
    return;
  }

  const lastChar = currentExpression[currentExpression.length - 1];

  // Nếu ký tự cuối đã là toán tử thì thay bằng toán tử mới
  if (OPERATORS.includes(lastChar)) {
    currentExpression = currentExpression.slice(0, -1) + op;
  } else {
    currentExpression += op;
  }

  updateDisplay();
}

function clearAll() {
  currentExpression = "";
  lastResult = null;
  justEvaluated = false;
  updateDisplay("0", false);
}

function deleteLast() {
  if (justEvaluated) {
    clearAll();
    return;
  }

  if (currentExpression.length > 0) {
    currentExpression = currentExpression.slice(0, -1);
  }
  updateDisplay();
}

function calculateResult() {
  if (currentExpression === "") {
    return;
  }

  try {
    const result = evaluateExpression(currentExpression);
    const displayExpr = formatExpressionForDisplay(currentExpression) + " =";

    lastResult = result;
    justEvaluated = true;

    expressionEl.textContent = displayExpr;
    resultEl.classList.remove("is-error");
    resultEl.textContent = String(result);
  } catch (error) {
    lastResult = null;
    justEvaluated = true;

    expressionEl.textContent = formatExpressionForDisplay(currentExpression);
    resultEl.classList.add("is-error");
    resultEl.textContent = error.message || "Biểu thức không hợp lệ";
  }
}

// --- 5. Lắng nghe sự kiện click và bàn phím ---

if (typeof document !== "undefined" && keypadEl) {
  keypadEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      clearAll();
    } else if (action === "backspace") {
      deleteLast();
    } else if (action === "equals") {
      calculateResult();
    } else if (value !== undefined) {
      if (OPERATORS.includes(value)) {
        appendOperator(value);
      } else {
        appendNumber(value);
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
      event.preventDefault();
      appendNumber(key);
      flashButton(`[data-value="${key}"]`);
    } else if (OPERATORS.includes(key)) {
      event.preventDefault();
      appendOperator(key);
      flashButton(`[data-value="${key}"]`);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculateResult();
      flashButton('[data-action="equals"]');
    } else if (key === "Backspace") {
      event.preventDefault();
      deleteLast();
      flashButton('[data-action="backspace"]');
    } else if (key === "Escape" || key === "Delete" || key.toLowerCase() === "c") {
      event.preventDefault();
      clearAll();
      flashButton('[data-action="clear"]');
    }
  });
}

function flashButton(selector) {
  const btn = keypadEl.querySelector(selector);
  if (!btn) return;
  btn.classList.add("is-active");
  setTimeout(() => btn.classList.remove("is-active"), 120);
}

// Cho phép kiểm thử hàm evaluateExpression trong môi trường Node (nếu có) mà không ảnh hưởng trình duyệt
if (typeof module !== "undefined" && module.exports) {
  module.exports = { add, subtract, multiply, divide, tokenize, evaluateExpression };
}

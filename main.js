const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0'; // Число, яке зараз вводиться
let operator = null;    // Поточний оператор
let previousInput = null; // Результат попередньої операції
let shouldResetDisplay = false; // Чи потрібно скинути дисплей при наступному введенні

// Оновлення дисплея
function updateDisplay() {
    resultInput.value = currentInput;
}

// Очищення калькулятора
function clear() {
    currentInput = '0';
    operator = null;
    previousInput = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Додавання цифри або десяткової коми
function appendNumber(number) {
    // Якщо потрібно скинути дисплей, починаємо нове число
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    // Якщо це десяткова кома
    if (number === '.') {
        // Не додавати, якщо вже є кома
        if (currentInput.includes('.')) return;
        // Якщо дисплей показує 0, додаємо 0.
        if (currentInput === '0') {
            currentInput = '0.';
        } else {
            currentInput += '.';
        }
    } else {
        // Якщо на дисплеї 0, замінюємо його новою цифрою
        if (currentInput === '0') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
    
    updateDisplay();
}

// Виконання обчислення
function calculate() {
    if (operator === null || previousInput === null) return;
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Ділення на нуль неможливе!');
                clear();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Округлення результату для уникнення проблем з плаваючою комою
    currentInput = String(Math.round(result * 100000000) / 100000000);
    updateDisplay();
}

// Обробка оператора
function handleOperator(op) {
    // Якщо вже є збережений оператор і попереднє число, виконуємо обчислення
    if (operator !== null && previousInput !== null && !shouldResetDisplay) {
        calculate();
    }
    
    // Зберігаємо поточне число як попереднє
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

// Обробка кнопки "="
function handleEquals() {
    if (operator === null || previousInput === null) return;
    
    calculate();
    operator = null;
    previousInput = null;
    shouldResetDisplay = true;
}

// Обробка натискань кнопок
buttons.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    
    const buttonText = e.target.textContent;
    
    // Перевірка типу кнопки
    if (buttonText >= '0' && buttonText <= '9') {
        appendNumber(buttonText);
    } else if (buttonText === '.') {
        appendNumber('.');
    } else if (buttonText === 'C') {
        clear();
    } else if (buttonText === '=') {
        handleEquals();
    } else if (['+', '-', '×', '÷'].includes(buttonText)) {
        handleOperator(buttonText);
    }
});

// Підтримка клавіатури
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.') {
        appendNumber('.');
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clear();
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
    } else if (e.key === '+') {
        handleOperator('+');
    } else if (e.key === '-') {
        handleOperator('-');
    } else if (e.key === '*') {
        handleOperator('×');
    } else if (e.key === '/') {
        e.preventDefault();
        handleOperator('÷');
    }
});

// Ініціалізація дисплея
updateDisplay();
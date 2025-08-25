document.addEventListener('DOMContentLoaded', function() {
    initCalculator();
});

function initCalculator() {
    const display = document.getElementById('display');
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            const value = this.textContent;
            
            if (value === '=') {
                calculate();
            } else if (value === 'C') {
                clearDisplay();
            } else {
                appendToDisplay(value);
            }
        });
    });

    document.addEventListener('keydown', function(event) {
        if (/[0-9+\-*/.=]/.test(event.key)) {
            if (event.key === '=' || event.key === 'Enter') {
                calculate();
            } else {
                appendToDisplay(event.key);
            }
        } else if (event.key === 'Escape' || event.key.toLowerCase() === 'c') {
            clearDisplay();
        } else if (event.key === 'Backspace') {
            display.value = display.value.slice(0, -1);
        }
    });
}

function appendToDisplay(value) {
    const display = document.getElementById('display');
    display.value += value;
}

function clearDisplay() {
    const display = document.getElementById('display');
    display.value = '';
}

function calculate() {
    const display = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Erro';
        setTimeout(() => {
            clearDisplay();
        }, 1000);
    }
}
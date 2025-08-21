
let expression = "";
let parenState = true;

function addValor(value) {

    const display = document.getElementById('display');

    if (value === '.') {
        const parts = display.value.split(/[\0\1\2\3\4\5\6\7\8\9]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) {
            return "";
        }

    }
    display.value += value;
    expression += value;
    document.getElementById('expression').textContent = expression;
}

function limparFuncao() {
    document.getElementById('display').value = '';
    expression = "";
    document.getElementById('expression').textContent = '';
}

function invertSinal() {
    const display = document.getElementById('display');
    if (display.value.length > 0) {
        if (display.value.startsWith('-')) {
            display.value = display.value.slice(1);
            expression = expression.slice(1);
        } else {
            display.value = '-' + display.value;
            expression = '-' + expression;
        }

    }
}

function entreParenteses() {
    const display = document.getElementById('display');
    const paren = parenState ? '(' : ')';
    display.value += paren;
    expression += paren;
    document.getElementById('expression').textContent = expression;
    parenState = !parenState;
}

function calcularResult() {
    const display = document.getElementById('display');
    try {
        display.value = eval(expression);
        expression = display.value;
    } catch (error) {
        display.value = 'Error';
    }
}

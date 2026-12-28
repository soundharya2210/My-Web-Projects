let display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/().\sA-Za-z]*$/.test(expression) ||
            !/^(?:(?:Math\.(?:sin|cos|tan|sqrt|log10|log|PI))|[0-9+\-*/().\s])*$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.value = Number(result.toFixed(8));
    } catch {
        display.value = "Error";
    }
}
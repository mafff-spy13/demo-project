
// Get the display element

let display = document.getElementById("display");


// Function to add numbers and operators

function appendValue(value) {

    display.value = display.value + value;

}


// Function to clear the display

function clearDisplay() {

    display.value = "";

}


// Function to calculate the result

function calculate() {

    try {

        let expression = display.value;

        // Allow only basic calculator expressions
        if (!/^[0-9+\-*/.()\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        display.value = result;

    }

    catch (error) {

        display.value = "Error";

    }

}

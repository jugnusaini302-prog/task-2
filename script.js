const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clear = document.getElementById("clear");
const equals = document.getElementById("equals");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    // If clear button is pressed
    if (button.id === "clear") {
      currentInput = "";
      display.value = "";
      return;
    }

    // If equals button is pressed
    if (button.id === "equals") {
      try {
        currentInput = eval(currentInput); // Evaluate the expression
        display.value = currentInput;
      } catch (error) {
        display.value = "Error";
      }
      return;
    }

    // Append value to current input
    currentInput += value;
    display.value = currentInput;
  });
});

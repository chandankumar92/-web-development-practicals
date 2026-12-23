const firstBox = document.querySelector("#first");
const secondBox = document.querySelector("#second");
const display = document.querySelector("#display");
const hint = document.querySelector("#hint");

// Shows the answer on the screen and a short message below
function show(value, message) {
  display.textContent = value;
  hint.textContent = message;
}

function solve(operation) {
  if (firstBox.value === "" || secondBox.value === "") {
    show("0", "Please fill in both numbers.");
    return;
  }

  const x = Number(firstBox.value);
  const y = Number(secondBox.value);

  if (operation === "divide" && y === 0) {
    show("0", "A number cannot be divided by zero.");
    return;
  }

  let answer;
  switch (operation) {
    case "add":
      answer = x + y;
      break;
    case "subtract":
      answer = x - y;
      break;
    case "multiply":
      answer = x * y;
      break;
    case "divide":
      answer = x / y;
      break;
  }

  // Cuts off tiny decimal errors such as 0.30000000000000004
  show(Number(answer.toPrecision(15)), "Here is your answer.");
}

// Give every button the same click action
document.querySelectorAll("[data-operation]").forEach(function (button) {
  button.addEventListener("click", function () {
    solve(button.dataset.operation);
  });
});

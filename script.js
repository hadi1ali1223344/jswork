function checkNumber() {
  const input = document.getElementById("numInput").value;
  const result = document.getElementById("result");

  if (input === "") {
    result.textContent = "Please enter a number.";
    result.style.color = "orange";
    return;
  }

  const num = Number(input);

  if (num > 0) {
    result.textContent = num + " is Positive";
    result.style.color = "green";
  } else if (num < 0) {
    result.textContent = num + " is Negative";
    result.style.color = "red";
  } else {
    result.textContent = num + " is Zero";
    result.style.color = "gray";
  }
}
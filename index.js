const inputs = document.querySelectorAll("#input");
const results = document.querySelectorAll("#result");
const errors = document.querySelectorAll("#error");
const usdInput = inputs[0];
const usdResult = results[0];
const usdError = errors[0];


const uzsInput = inputs[1];
const uzsResult = results[1];
const uzsError = errors[1];

let timeout1, timeout2;


usdInput.addEventListener("input", () => {
  clearTimeout(timeout1);

  const value = Number(usdInput.value);

  if (value <= 0 || isNaN(value)) {
    usdError.innerText = "Please enter a valid number!";
    setTimeout(() => usdError.innerText = "", 2000);
    usdResult.innerText = "";
    return;
  }

  usdError.innerText = "";
  usdResult.innerText = (value * 12050).toLocaleString() + " so'm";

  timeout1 = setTimeout(() => {
    usdResult.innerText = "";
    usdInput.value = "";
  }, 10000);
});


uzsInput.addEventListener("input", () => {
  clearTimeout(timeout2);

  const value = Number(uzsInput.value);

  if (value <= 0 || isNaN(value)) {
    uzsError.innerText = "Please enter a valid number!";
    setTimeout(() => uzsError.innerText = "", 2000);
    uzsResult.innerText = "";
    return;
  }

  uzsError.innerText = "";
  uzsResult.innerText = (value / 12050).toFixed(2) + " $";

  timeout2 = setTimeout(() => {
    uzsResult.innerText = "";
    uzsInput.value = "";
  }, 10000);
});

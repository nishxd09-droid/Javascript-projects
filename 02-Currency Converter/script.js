const amountInput = document.querySelector(".searchBox");
const convertButton = document.querySelector(".convert");
const resetButton = convertButton.nextElementSibling;

const fromCurrency = document.querySelector(".from");
const toCurrency = document.querySelector(".to");
const finalAmount = document.getElementById("finalAmount");

convertButton.addEventListener("click", getResults);
resetButton.addEventListener("click", clearVal);

async function getResults() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amount = Number(amountInput.value);

  if (from.length !== 3 || to.length !== 3 || amountInput.value === "") {
    finalAmount.textContent = "Enter an amount and pick both currencies";
    return;
  }

  if (from === to) {
    finalAmount.textContent = amount.toFixed(2);
    return;
  }

  try {
    const response = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    finalAmount.textContent = (amount * data.rate).toFixed(2);
  } catch (error) {
    console.error(error);
    finalAmount.textContent = "Could not get the rate";
  }
}

function clearVal() {
  amountInput.value = "";
  fromCurrency.selectedIndex = 0;
  toCurrency.selectedIndex = 0;
  finalAmount.textContent = "0.00";
}
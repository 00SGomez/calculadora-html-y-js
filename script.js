let value = "";

const display = document.getElementById("display");
const buttons = document.querySelectorAll("button[data-num]");
const clearBtn = document.getElementById("clear");

function formatNumber(num) {
  return Number(num).toLocaleString('es-ES');
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const num = button.getAttribute("data-num");

    if (value === "0") value = "";
    value += num;

    let formatted = value;
    if (!isNaN(value)) {
      formatted = formatNumber(value);
    }

    display.innerText = formatted;
  });
});

clearBtn.addEventListener("click", () => {
  value = "";
  display.innerText = "0";
});
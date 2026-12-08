let balance = 0;

const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");
const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");
const balanceElement = document.getElementById("balance");

const descError = document.createElement("p");
descError.style.margin = "4px 0 0";
descInput.insertAdjacentElement("afterend", descError);

const amountError = document.createElement("p");
amountError.style.margin = "4px 0 0";
amountInput.insertAdjacentElement("afterend", amountError);

function addTransaction(type) {
  const desc = descInput.value.trim();
  const amountValue = amountInput.value.trim();
  const amount = Number(amountValue);

  descError.textContent = "";
  amountError.textContent = "";

  if (desc === "") {
    descError.style.color = "gray";
    descError.textContent = "Du måste fylla i båda rutorna.";
  }

  if (amountValue === "") {
    amountError.style.color = "gray";
    amountError.textContent = "Du måste fylla i båda rutorna.";
  }

  if (desc === "" || amountValue === "") {
    return;
  }

  if (Number.isNaN(amount)) {
    amountError.style.color = "red";
    amountError.textContent = "Beloppet måste vara en siffra.";
    return;
  }

  const listItem = document.createElement("li");
  const typeText = type === "income" ? "Inkomst" : "Utgift";
  listItem.textContent = `${desc} - ${amount} kr (${typeText})`;

  if (type === "income") {
    incomeList.appendChild(listItem);
    balance += amount;
  } else {
    expenseList.appendChild(listItem);
    balance -= amount;
  }

  balanceElement.textContent = balance;
  descInput.value = "";
  amountInput.value = "";
}

incomeBtn.addEventListener("click", () => addTransaction("income"));
expenseBtn.addEventListener("click", () => addTransaction("expense"));

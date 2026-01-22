let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let limit = Number(localStorage.getItem("limit")) || 0;

function setLimit() {
  const limitValue = Number(document.getElementById("limitInput").value);

  if (limitValue <= 0) {
    alert("Please enter a valid limit");
    return;
  }

  limit = limitValue;
  localStorage.setItem("limit", limit);
  document.getElementById("limitInput").value = "";
  renderExpenses();
}

function addExpense() {
  const name = document.getElementById("expenseName").value.trim();
  const amount = Number(document.getElementById("expenseAmount").value);

  if (name === "" || amount <= 0) {
    alert("Please enter valid expense details");
    return;
  }

  expenses.push({ name, amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";

  renderExpenses();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function renderExpenses() {
  const list = document.getElementById("expenseList");
  const totalSpan = document.getElementById("total");
  const warning = document.getElementById("warning");

  list.innerHTML = "";
  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${expense.name} - ₹${expense.amount}</span>
      <button onclick="deleteExpense(${index})">Delete</button>
    `;
    list.appendChild(li);
  });

  totalSpan.textContent = total;

  if (limit > 0 && total > limit) {
    warning.textContent = `Warning: Expense limit of ₹${limit} exceeded!`;
  } else if (limit > 0) {
    warning.textContent = `Expense limit set to ₹${limit}`;
  } else {
    warning.textContent = "";
  }
}

renderExpenses();

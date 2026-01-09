import { Expense, Category } from "./types";

const expenseForm = document.getElementById("expense-form") as HTMLFormElement;
const expenseType = document.getElementById("type") as HTMLSelectElement;
const expenseDescription = document.getElementById("description") as HTMLInputElement;
const expenseAmount = document.getElementById("amount") as HTMLInputElement;
const expenseCategory = document.getElementById("category") as HTMLSelectElement;
const expenseDate = document.getElementById("date") as HTMLInputElement;
const expenseList = document.getElementById("transaction-list") as HTMLTableSectionElement;
const searchInput = document.getElementById("search-input") as HTMLInputElement;
const toastContainer = document.getElementById("toast-container") as HTMLDivElement;

const totalBalance = document.getElementById("total-balance") as HTMLParagraphElement;
const totalIncome = document.getElementById("total-income") as HTMLParagraphElement;
const totalExpenses = document.getElementById("total-expenses") as HTMLParagraphElement;

// Set default date to today
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
expenseDate.value = today;
expenseDate.defaultValue = today;

let expenses: Expense[] = [];

function showToast(message: string, type: "success" | "error" = "success") {
  const toast = document.createElement("div");
  toast.className = `pointer-events-auto min-w-[240px] px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${type === "success" ? "bg-emerald-600" : "bg-rose-600"}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("translate-y-2", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function updateStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadStorage() {
  const storedExpenses = localStorage.getItem("expenses");
  if (storedExpenses) {
    try {
      expenses = JSON.parse(storedExpenses);
    } catch (error) {
      console.error("Failed to parse expenses from local storage:", error);
      expenses = [];
    }
    updateStats();
    renderTable();
  }
}

function updateStats() {
  const amounts = expenses.map((expense) => expense.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);
  const income = amounts.filter((item) => item > 0).reduce((acc, item) => (acc += item), 0);
  const expense = amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) * -1;
  const formatNumber = (num: number) => num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  totalBalance.innerText = `$${formatNumber(total)}`;
  totalIncome.innerText = `$${formatNumber(income)}`;
  totalExpenses.innerText = `$${formatNumber(expense)}`;
}

function renderTable(expensesToRender: Expense[] = expenses) {
  expenseList.innerHTML = "";

  // Sort transactions by date in descending order (most recent first)
  const sortedExpenses = [...expensesToRender].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sortedExpenses.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.className = "px-6 py-8 text-center text-slate-500 italic";
    cell.textContent = "No transactions found";
    row.appendChild(cell);
    expenseList.appendChild(row);
    return;
  }

  sortedExpenses.forEach((expense) => {
    const row = document.createElement("tr");
    row.className = "hover:bg-slate-50 transition-colors";

    // Date Column
    const dateCell = document.createElement("td");
    dateCell.className = "px-6 py-4 whitespace-nowrap text-slate-700";
    dateCell.textContent = expense.date;
    row.appendChild(dateCell);

    // Description Column
    const descCell = document.createElement("td");
    descCell.className = "px-6 py-4 text-slate-700 font-medium";
    descCell.textContent = expense.description;
    row.appendChild(descCell);

    // Category Column
    const catCell = document.createElement("td");
    catCell.className = "px-6 py-4";
    const catSpan = document.createElement("span");
    catSpan.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800";
    catSpan.textContent = expense.category;
    catCell.appendChild(catSpan);
    row.appendChild(catCell);

    // Amount Column
    const amountCell = document.createElement("td");
    amountCell.className = "px-6 py-4 text-right font-medium";
    amountCell.classList.add(expense.amount >= 0 ? "text-emerald-600" : "text-red-600");
    amountCell.textContent = `$${expense.amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    row.appendChild(amountCell);

    // Action Column
    const actionCell = document.createElement("td");
    actionCell.className = "px-6 py-4 text-center";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "text-rose-600 hover:text-rose-900 font-medium text-sm transition-colors";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      expenses = expenses.filter((e) => e.id !== expense.id);
      updateStorage();
      updateStats();

      const searchTerm = searchInput.value.toLowerCase();
      const filtered = expenses.filter((e) => e.description.toLowerCase().includes(searchTerm) || e.category.toLowerCase().includes(searchTerm));
      renderTable(filtered);
      showToast("Transaction deleted successfully", "success");
    });
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    expenseList.appendChild(row);
  });
}

searchInput.addEventListener("input", (e) => {
  const searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
  const filtered = expenses.filter((expense) => expense.description.toLowerCase().includes(searchTerm) || expense.category.toLowerCase().includes(searchTerm));
  renderTable(filtered);
});

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (isNaN(parseFloat(expenseAmount.value))) {
    showToast("Please enter a valid amount.", "error");
    return;
  }

  const isIncome = expenseType.value === "income";
  const amountValue = parseFloat(expenseAmount.value);
  const finalAmount = isIncome ? Math.abs(amountValue) : -Math.abs(amountValue);

  const newExpense: Expense = {
    id: crypto.randomUUID(),
    description: expenseDescription.value,
    amount: finalAmount,
    category: expenseCategory.value as Category,
    date: expenseDate.value,
  };

  expenses.push(newExpense);
  updateStorage();
  updateStats();
  searchInput.value = "";
  renderTable();
  showToast("Transaction added successfully", "success");
  expenseForm.reset();
});

loadStorage();

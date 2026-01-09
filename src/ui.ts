import { Expense } from "./types.ts";
import { formatCurrency } from "./utils.ts";

const expenseList = document.getElementById("transaction-list") as HTMLTableSectionElement;
const toastContainer = document.getElementById("toast-container") as HTMLDivElement;
const totalBalance = document.getElementById("total-balance") as HTMLParagraphElement;
const totalIncome = document.getElementById("total-income") as HTMLParagraphElement;
const totalExpenses = document.getElementById("total-expenses") as HTMLParagraphElement;

export function showToast(message: string, type: "success" | "error" = "success") {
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

export function updateStats(expenses: Expense[]) {
  const amounts = expenses.map((expense) => expense.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);
  const income = amounts.filter((item) => item > 0).reduce((acc, item) => (acc += item), 0);
  const expense = amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) * -1;

  totalBalance.innerText = `$${formatCurrency(total)}`;
  totalIncome.innerText = `$${formatCurrency(income)}`;
  totalExpenses.innerText = `$${formatCurrency(expense)}`;
}

export function renderTable(expenses: Expense[], onDelete: (id: string) => void) {
  expenseList.innerHTML = "";

  // Sort transactions by date in descending order (most recent first)
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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

    const createCell = (content: string | HTMLElement, className: string) => {
      const cell = document.createElement("td");
      cell.className = className;
      if (typeof content === "string") cell.textContent = content;
      else cell.appendChild(content);
      return cell;
    };

    row.appendChild(createCell(expense.date, "px-6 py-4 whitespace-nowrap text-slate-700"));
    row.appendChild(createCell(expense.description, "px-6 py-4 text-slate-700 font-medium"));

    const catSpan = document.createElement("span");
    catSpan.className = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800";
    catSpan.textContent = expense.category;
    row.appendChild(createCell(catSpan, "px-6 py-4"));

    const amountClass = `px-6 py-4 text-right font-medium ${expense.amount >= 0 ? "text-emerald-600" : "text-red-600"}`;
    row.appendChild(createCell(`$${formatCurrency(expense.amount)}`, amountClass));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "text-rose-600 hover:text-rose-900 font-medium text-sm transition-colors";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => onDelete(expense.id));
    row.appendChild(createCell(deleteBtn, "px-6 py-4 text-center"));

    expenseList.appendChild(row);
  });
}

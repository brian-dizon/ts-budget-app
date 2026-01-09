import { Expense, Category } from "./types.ts";
import { getTodayDate } from "./utils.ts";
import { loadExpenses, saveExpenses } from "./storage.ts";
import { renderTable, updateStats, showToast } from "./ui.ts";

const expenseForm = document.getElementById("expense-form") as HTMLFormElement;
const expenseType = document.getElementById("type") as HTMLSelectElement;
const expenseDescription = document.getElementById("description") as HTMLInputElement;
const expenseAmount = document.getElementById("amount") as HTMLInputElement;
const expenseCategory = document.getElementById("category") as HTMLSelectElement;
const expenseDate = document.getElementById("date") as HTMLInputElement;
const searchInput = document.getElementById("search-input") as HTMLInputElement;

// Set default date to today
expenseDate.value = getTodayDate();
expenseDate.defaultValue = getTodayDate();

let expenses: Expense[] = [];

const handleDelete = (id: string) => {
  expenses = expenses.filter((e) => e.id !== id);
  saveExpenses(expenses);
  updateStats(expenses);

  const searchTerm = searchInput.value.toLowerCase();
  const filtered = expenses.filter((e) => e.description.toLowerCase().includes(searchTerm) || e.category.toLowerCase().includes(searchTerm));
  renderTable(filtered, handleDelete);
  showToast("Transaction deleted successfully", "success");
};

searchInput.addEventListener("input", (e) => {
  const searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
  const filtered = expenses.filter((expense) => expense.description.toLowerCase().includes(searchTerm) || expense.category.toLowerCase().includes(searchTerm));
  renderTable(filtered, handleDelete);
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
  saveExpenses(expenses);
  updateStats(expenses);
  searchInput.value = "";
  renderTable(expenses, handleDelete);
  showToast("Transaction added successfully", "success");
  expenseForm.reset();
});

expenses = loadExpenses();
updateStats(expenses);
renderTable(expenses, handleDelete);

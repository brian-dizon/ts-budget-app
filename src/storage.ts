// Create a dedicated file for storage.
// This isolates the try...catch logic and makes it reusable.
import { Expense } from "./types";

const STORAGE_KEY = "expenses";

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function loadExpenses(): Expense[] {
  const storedExpenses = localStorage.getItem(STORAGE_KEY);
  if (storedExpenses) {
    try {
      return JSON.parse(storedExpenses);
    } catch (error) {
      console.error("Failed to parse expenses from local storage:", error);
      return [];
    }
  }
  return [];
}

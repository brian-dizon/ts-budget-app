export type Category = "Business" | "Personal" | "Bills" | "Marketing";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  date: string;
}

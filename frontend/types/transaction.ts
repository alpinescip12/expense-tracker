export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionPayload {
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  notes: string;
}

export interface TransactionStats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}


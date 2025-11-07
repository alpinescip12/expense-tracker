import axios from "axios";
import type {
  Transaction,
  TransactionPayload,
  TransactionStats
} from "@/types/transaction";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:9876";

const client = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

export interface TransactionQueryParams {
  startDate?: string;
  endDate?: string;
  category?: string;
  type?: "income" | "expense";
}

interface TransactionResponse {
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export async function fetchTransactions(
  params: TransactionQueryParams = {}
): Promise<{ data: Transaction[]; stats: TransactionStats }> {
  const response = await client.get<TransactionResponse>("/api/transactions", {
    params
  });

  const { transactions, totalIncome, totalExpense, balance } = response.data;

  return {
    data: transactions,
    stats: {
      totalIncome,
      totalExpense,
      balance
    }
  };
}

export async function createTransaction(payload: TransactionPayload) {
  const response = await client.post<Transaction>("/api/transactions", payload);
  return response.data;
}

export async function updateTransaction(
  id: number,
  payload: TransactionPayload
) {
  const response = await client.put<Transaction>(`/api/transactions/${id}`, payload);
  return response.data;
}

export async function deleteTransaction(id: number) {
  await client.delete(`/api/transactions/${id}`);
}


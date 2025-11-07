import dayjs from "dayjs";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

import type { Transaction } from "@/types/transaction";

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

export function TransactionList({ transactions, onEdit, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center gap-2 p-8 text-center text-slate-500">
        <p className="text-sm font-medium">Belum ada transaksi</p>
        <p className="text-sm">Mulai catat pemasukan dan pengeluaranmu.</p>
      </div>
    );
  }

  return (
    <div className="card divide-y divide-slate-100 overflow-hidden">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-6"
        >
          <div className="flex-1">
            <p className="font-semibold text-slate-900">
              {transaction.category}
            </p>
            <p className="text-sm text-slate-500">
              {dayjs(transaction.date).format("dddd, DD MMM YYYY")}
            </p>
            {transaction.notes ? (
              <p className="mt-2 text-sm text-slate-600">{transaction.notes}</p>
            ) : null}
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p
              className={`text-lg font-semibold ${
                transaction.type === "income" ? "text-income" : "text-expense"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"}
              {transaction.amount.toLocaleString(undefined, {
                style: "currency",
                currency: "IDR"
              })}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onEdit(transaction)}
                className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-primary hover:text-primary"
                aria-label="Edit transaksi"
              >
                <PencilSquareIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(transaction)}
                className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-expense hover:text-expense"
                aria-label="Hapus transaksi"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


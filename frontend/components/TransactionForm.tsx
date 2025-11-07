"use client";

import { useEffect, useState, type FormEvent } from "react";
import dayjs from "dayjs";

import type {
  Transaction,
  TransactionPayload,
  TransactionType
} from "@/types/transaction";

interface TransactionFormProps {
  mode: "create" | "edit";
  initialData?: Transaction;
  onSubmit: (payload: TransactionPayload) => Promise<void> | void;
  onCancel: () => void;
}

const categories = [
  "Makanan",
  "Transport",
  "Belanja",
  "Tagihan",
  "Hiburan"
];

const typeLabels: Record<TransactionType, string> = {
  income: "Pemasukan",
  expense: "Pengeluaran"
};

const defaultPayload: TransactionPayload = {
  date: dayjs().format("YYYY-MM-DD"),
  amount: 0,
  category: categories[0],
  type: "expense",
  notes: ""
};

export function TransactionForm({
  mode,
  initialData,
  onSubmit,
  onCancel
}: TransactionFormProps) {
  const [payload, setPayload] = useState<TransactionPayload>(defaultPayload);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!initialData) {
      setPayload(defaultPayload);
      return;
    }

    setPayload({
      date: dayjs(initialData.date).format("YYYY-MM-DD"),
      amount: initialData.amount,
      category: initialData.category,
      type: initialData.type,
      notes: initialData.notes
    });
  }, [initialData]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({
        ...payload,
        amount: Number(payload.amount),
        date: dayjs(payload.date).toISOString()
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-slate-600">Tanggal</label>
          <input
            type="date"
            value={dayjs(payload.date).format("YYYY-MM-DD")}
            onChange={(event) =>
              setPayload((previous) => ({
                ...previous,
                date: event.target.value
              }))
            }
            required
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-slate-600">Jumlah</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={payload.amount}
            onChange={(event) =>
              setPayload((previous) => ({
                ...previous,
                amount: Number(event.target.value)
              }))
            }
            required
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-slate-600">Kategori</label>
          <select
            value={payload.category}
            onChange={(event) =>
              setPayload((previous) => ({
                ...previous,
                category: event.target.value
              }))
            }
            required
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-slate-600">Tipe</label>
          <div className="mt-1 flex rounded-lg border border-slate-200 p-1 text-sm">
            {(["income", "expense"] as TransactionType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() =>
                  setPayload((previous) => ({
                    ...previous,
                    type
                  }))
                }
                className={`flex-1 rounded-md px-3 py-2 font-medium transition ${
                  payload.type === type
                    ? type === "income"
                      ? "bg-income text-white"
                      : "bg-expense text-white"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {typeLabels[type]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium text-slate-600">Catatan</label>
        <textarea
          value={payload.notes}
          onChange={(event) =>
            setPayload((previous) => ({
              ...previous,
              notes: event.target.value
            }))
          }
          rows={3}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Tulis catatan tambahan"
        />
      </div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mode === "create" ? "Tambah" : "Simpan"}
        </button>
      </div>
    </form>
  );
}


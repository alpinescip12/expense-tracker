'use client';

import { useCallback, useEffect, useMemo, useState } from "react";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";
import "dayjs/locale/id";

import { Dashboard } from "@/components/Dashboard";
import { FilterBar } from "@/components/FilterBar";
import { Modal } from "@/components/Modal";
import { ToastContainer, type ToastMessage } from "@/components/Toast";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction
} from "@/lib/api";
import type {
  Transaction,
  TransactionPayload,
  TransactionStats
} from "@/types/transaction";

interface Filters {
  startDate: string | null;
  endDate: string | null;
  category: string | null;
  type: "income" | "expense" | null;
}

dayjs.locale("id");

const initialStats: TransactionStats = {
  totalIncome: 0,
  totalExpense: 0,
  balance: 0
};

const defaultFilters: Filters = {
  startDate: dayjs().startOf("month").toISOString(),
  endDate: null,
  category: null,
  type: null
};

export default function HomePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<TransactionStats>(initialStats);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((toast: Omit<ToastMessage, "id">) => {
    setToasts((previous) => [
      ...previous,
      {
        ...toast,
        id: Date.now()
      }
    ]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const { data, stats } = await fetchTransactions({
        startDate: filters.startDate ?? undefined,
        endDate: filters.endDate ?? undefined,
        category: filters.category ?? undefined,
        type: filters.type ?? undefined
      });
      setTransactions(data);
      setStats(stats);
    } catch (error) {
      console.error(error);
      addToast({
        title: "Gagal memuat data",
        description: "Periksa koneksi ke server backend.",
        variant: "error"
      });
    } finally {
      setLoading(false);
    }
  }, [addToast, filters]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleCreate = async (payload: TransactionPayload) => {
    await createTransaction(payload);
    addToast({
      title: "Transaksi ditambahkan",
      variant: "success"
    });
    setModalOpen(false);
    await refreshData();
  };

  const handleUpdate = async (payload: TransactionPayload) => {
    if (!selectedTransaction) return;
    await updateTransaction(selectedTransaction.id, payload);
    addToast({
      title: "Transaksi diperbarui",
      variant: "success"
    });
    setModalOpen(false);
    setSelectedTransaction(null);
    await refreshData();
  };

  const handleDelete = async (transaction: Transaction) => {
    if (!confirm(`Hapus transaksi ${transaction.category}?`)) {
      return;
    }

    await deleteTransaction(transaction.id);
    addToast({
      title: "Transaksi dihapus",
      variant: "success"
    });
    await refreshData();
  };

  const openCreateModal = () => {
    setModalMode("create");
    setSelectedTransaction(null);
    setModalOpen(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setModalMode("edit");
    setSelectedTransaction(transaction);
    setModalOpen(true);
  };

  const transactionsForList = useMemo(() => transactions, [transactions]);

  return (
    <main className="container-responsive py-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Expense Tracker</h1>
          <p className="mt-2 text-sm text-slate-600">
            Kelola pemasukan dan pengeluaran dengan mudah.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary/90"
        >
          <PlusCircleIcon className="h-5 w-5" />
          Tambah Transaksi
        </button>
      </header>

      <section className="space-y-6">
        <Dashboard stats={stats} />

        <FilterBar filters={filters} onChange={setFilters} />

        {loading ? (
          <div className="card flex items-center justify-center p-12">
            <p className="text-sm font-medium text-slate-500">
              Memuat transaksi...
            </p>
          </div>
        ) : (
          <TransactionList
            transactions={transactionsForList}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        )}
      </section>

      <button
        type="button"
        onClick={openCreateModal}
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl transition hover:bg-primary/90 sm:hidden"
        aria-label="Tambah transaksi"
      >
        <PlusCircleIcon className="h-7 w-7" />
      </button>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedTransaction(null);
        }}
        title={modalMode === "create" ? "Tambah Transaksi" : "Edit Transaksi"}
      >
        <TransactionForm
          mode={modalMode}
          initialData={selectedTransaction ?? undefined}
          onCancel={() => {
            setModalOpen(false);
            setSelectedTransaction(null);
          }}
          onSubmit={modalMode === "create" ? handleCreate : handleUpdate}
        />
      </Modal>

      <ToastContainer messages={toasts} onDismiss={removeToast} />
    </main>
  );
}


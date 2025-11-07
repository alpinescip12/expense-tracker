import { StatsCard } from "@/components/StatsCard";
import type { TransactionStats } from "@/types/transaction";

interface DashboardProps {
  stats: TransactionStats;
}

export function Dashboard({ stats }: DashboardProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatsCard
        title="Total Pemasukan"
        value={stats.totalIncome}
        description="Ringkasan pemasukan"
        variant="income"
      />
      <StatsCard
        title="Total Pengeluaran"
        value={stats.totalExpense}
        description="Ringkasan pengeluaran"
        variant="expense"
      />
      <StatsCard
        title="Saldo"
        value={stats.balance}
        description={
          stats.balance >= 0
            ? "Kondisi keuangan sehat"
            : "Perhatikan pengeluaran"
        }
        variant="neutral"
      />
    </section>
  );
}


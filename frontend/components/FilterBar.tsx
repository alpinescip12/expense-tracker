"use client";

import { useMemo } from "react";
import dayjs from "dayjs";

interface FilterBarProps {
  filters: {
    startDate: string | null;
    endDate: string | null;
    category: string | null;
    type: "income" | "expense" | null;
  };
  onChange: (filters: FilterBarProps["filters"]) => void;
}

const categories = [
  "All",
  "Makanan",
  "Transport",
  "Belanja",
  "Tagihan",
  "Hiburan"
];

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const formattedFilters = useMemo(
    () => ({
      startDate: filters.startDate ? dayjs(filters.startDate).format("YYYY-MM-DD") : "",
      endDate: filters.endDate ? dayjs(filters.endDate).format("YYYY-MM-DD") : "",
      category: filters.category ?? "All",
      type: filters.type ?? "all"
    }),
    [filters]
  );

  return (
    <div className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row">
        <div className="flex flex-col">
          <label className="text-xs font-semibold uppercase text-slate-500">
            Dari
          </label>
          <input
            type="date"
            value={formattedFilters.startDate}
            onChange={(event) =>
              onChange({
                ...filters,
                startDate: event.target.value ? event.target.value : null
              })
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-semibold uppercase text-slate-500">
            Sampai
          </label>
          <input
            type="date"
            value={formattedFilters.endDate}
            onChange={(event) =>
              onChange({
                ...filters,
                endDate: event.target.value ? event.target.value : null
              })
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={formattedFilters.category}
          onChange={(event) =>
            onChange({
              ...filters,
              category: event.target.value === "All" ? null : event.target.value
            })
          }
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <select
          value={formattedFilters.type}
          onChange={(event) =>
            onChange({
              ...filters,
              type: event.target.value === "all" ? null : (event.target.value as "income" | "expense")
            })
          }
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          <option value="all">Semua</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
      </div>
    </div>
  );
}


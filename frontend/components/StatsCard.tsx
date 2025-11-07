interface StatsCardProps {
  title: string;
  value: number;
  description?: string;
  variant?: "income" | "expense" | "neutral";
}

const variantClasses: Record<NonNullable<StatsCardProps["variant"]>, string> = {
  income: "bg-income/10 text-income",
  expense: "bg-expense/10 text-expense",
  neutral: "bg-primary/10 text-primary"
};

export function StatsCard({
  title,
  value,
  description,
  variant = "neutral"
}: StatsCardProps) {
  return (
    <div className="card p-6">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-3 text-3xl font-bold text-slate-900">
        {value.toLocaleString(undefined, {
          style: "currency",
          currency: "IDR"
        })}
      </p>
      {description ? (
        <p className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${variantClasses[variant]}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}



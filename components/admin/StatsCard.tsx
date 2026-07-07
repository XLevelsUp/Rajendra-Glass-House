interface StatsCardProps {
  label: string;
  value: number | string;
  sub?: string;
  icon: React.ReactNode;
  accent?: boolean;
}

export function StatsCard({ label, value, sub, icon, accent }: StatsCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm p-6 flex items-start gap-4 ${
        accent ? 'border-gold/40 shadow-gold/10' : 'border-ink-200'
      }`}
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
          accent ? 'bg-gold/10 text-gold' : 'bg-ink-100 text-ink-500'
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wider text-ink-500 uppercase mb-1">
          {label}
        </p>
        <p className="text-3xl font-bold text-ink-950 font-serif leading-none">
          {value}
        </p>
        {sub && (
          <p className="text-xs text-ink-400 font-medium mt-1">{sub}</p>
        )}
      </div>
    </div>
  );
}

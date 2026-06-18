import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  trend?: {
    direction: 'up' | 'down';
    value: string;
  };
}

export default function StatsCard({ icon: Icon, value, label, trend }: StatsCardProps) {
  return (
    <div
      className="bg-[#1A2E1A] p-5 text-white border border-white/10"
      style={{ borderRadius: 0 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 bg-white/10">
          <Icon size={20} className="text-[#E85D24]" />
        </div>
        {trend && (
          <span
            className={`text-xs font-mono ${
              trend.direction === 'up' ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {trend.direction === 'up' ? '+' : '-'}{trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold font-mono tracking-tight mb-1">
        {value}
      </p>
      <p className="text-xs text-white/60 font-sans uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}

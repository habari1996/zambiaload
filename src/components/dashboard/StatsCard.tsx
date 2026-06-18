import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: number;
}

export default function StatsCard({ label, value, icon: Icon, trend }: StatsCardProps) {
  return (
    <div className="flex items-center gap-5 rounded-none bg-[#1A2E1A] p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10">
        <Icon className="h-6 w-6 text-[#E85D24]" />
      </div>
      <div className="min-w-0">
        <p className="truncate font-['DM Sans'] text-sm text-white/60">{label}</p>
        <p className="mt-1 font-['Space_Mono'] text-2xl text-white">{value}</p>
        {trend !== undefined && (
          <div className={`mt-1 flex items-center gap-1 text-xs ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{trend >= 0 ? '+' : ''}{trend}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

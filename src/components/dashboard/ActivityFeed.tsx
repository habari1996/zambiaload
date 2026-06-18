import { Package, CheckCircle, UserCheck, Wallet, Truck, AlertCircle } from 'lucide-react';

interface Activity {
  id: string;
  type: 'load' | 'bid' | 'user' | 'payment' | 'delivery' | 'alert';
  message: string;
  time: string;
}

const iconMap = {
  load: Package,
  bid: CheckCircle,
  user: UserCheck,
  payment: Wallet,
  delivery: Truck,
  alert: AlertCircle,
};

const colorMap = {
  load: 'text-[#E85D24] bg-[#E85D24]/10',
  bid: 'text-emerald-500 bg-emerald-500/10',
  user: 'text-blue-500 bg-blue-500/10',
  payment: 'text-amber-500 bg-amber-500/10',
  delivery: 'text-purple-500 bg-purple-500/10',
  alert: 'text-red-500 bg-red-500/10',
};

interface ActivityFeedProps {
  activities: Activity[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="space-y-0">
      {activities.map((a) => {
        const Icon = iconMap[a.type];
        const color = colorMap[a.type];
        return (
          <div
            key={a.id}
            className="flex items-start gap-4 border-b border-black/5 py-4 last:border-0"
          >
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center ${color}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-[#1A2E1A]">{a.message}</p>
              <p className="mt-1 text-xs text-[#1A2E1A]/40">{a.time}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

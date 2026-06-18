import { motion } from 'framer-motion';
import {
  Truck,
  UserCheck,
  DollarSign,
  AlertCircle,
  FileText,
  Star,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react';

export interface ActivityItem {
  id: string;
  type: 'load' | 'bid' | 'verify' | 'payment' | 'alert' | 'document' | 'review' | 'message';
  description: string;
  timestamp: string;
}

const iconMap: Record<ActivityItem['type'], LucideIcon> = {
  load: Truck,
  bid: DollarSign,
  verify: UserCheck,
  payment: DollarSign,
  alert: AlertCircle,
  document: FileText,
  review: Star,
  message: MessageSquare,
};

const colorMap: Record<ActivityItem['type'], string> = {
  load: '#E85D24',
  bid: '#2563EB',
  verify: '#16A34A',
  payment: '#059669',
  alert: '#DC2626',
  document: '#7C3AED',
  review: '#D97706',
  message: '#0891B2',
};

interface ActivityFeedProps {
  items: ActivityItem[];
}

export default function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div className="bg-white border border-black/[0.06]" style={{ borderRadius: 0 }}>
      <div className="px-5 py-4 border-b border-black/[0.06]">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1A2E1A]">
          Recent Activity
        </h3>
      </div>
      <div className="divide-y divide-black/[0.04]">
        {items.map((item, index) => {
          const Icon = iconMap[item.type];
          const color = colorMap[item.type];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#F7F2EA] transition-colors"
            >
              <div
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center"
                style={{ backgroundColor: `${color}15`, borderRadius: 0 }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#1A2E1A] font-sans truncate">
                  {item.description}
                </p>
              </div>
              <span className="text-xs text-[#1A2E1A]/40 font-mono flex-shrink-0">
                {item.timestamp}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

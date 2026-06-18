import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import Sidebar from '@/components/dashboard/Sidebar';
import type { SidebarTab } from '@/components/dashboard/Sidebar';
import StatsCard from '@/components/dashboard/StatsCard';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';

/* ------------------------------------------------------------------ */
/*  Mock Data                                                         */
/* ------------------------------------------------------------------ */

const loadsOverTimeData = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const base = 8 + Math.sin(day / 5) * 4;
  return {
    day: `${day}`,
    loads: Math.max(1, Math.round(base + Math.random() * 8)),
  };
});

const topRoutesData = [
  { route: 'Lusaka → Ndola', revenue: 48500 },
  { route: 'Kitwe → Lusaka', revenue: 39200 },
  { route: 'Ndola → Livingstone', revenue: 28400 },
  { route: 'Lusaka → Solwezi', revenue: 22100 },
  { route: 'Chipata → Lusaka', revenue: 18300 },
];

const usersByRoleData = [
  { name: 'Cargo Owners', value: 64, color: '#E85D24' },
  { name: 'Hauliers', value: 43, color: '#1A2E1A' },
  { name: 'Admin', value: 5, color: '#D4E0D1' },
];

const loadStatusData = [
  { status: 'Open', count: 12 },
  { status: 'Bidding', count: 8 },
  { status: 'Assigned', count: 15 },
  { status: 'In Transit', count: 22 },
  { status: 'Delivered', count: 48 },
];

export type ExtendedLoadStatus =
  | 'Open'
  | 'Bidding'
  | 'Assigned'
  | 'In Transit'
  | 'Delivered'
  | 'Cancelled';

interface MockLoad {
  id: string;
  origin: string;
  destination: string;
  material: string;
  weight: number;
  rate: number;
  status: ExtendedLoadStatus;
  postedBy: string;
  date: string;
}

const mockLoads: MockLoad[] = [
  { id: 'LOAD-1001', origin: 'Lusaka', destination: 'Ndola', material: 'Copper Ore', weight: 32000, rate: 18500, status: 'Delivered', postedBy: 'Mopani Copper Mines', date: '2024-06-14' },
  { id: 'LOAD-1002', origin: 'Kitwe', destination: 'Lusaka', material: 'Cement', weight: 28000, rate: 15200, status: 'In Transit', postedBy: 'Dangote Cement', date: '2024-06-15' },
  { id: 'LOAD-1003', origin: 'Livingstone', destination: 'Solwezi', material: 'Maize', weight: 25000, rate: 22100, status: 'Assigned', postedBy: 'Zambia Grain Co.', date: '2024-06-16' },
  { id: 'LOAD-1004', origin: 'Ndola', destination: 'Chipata', material: 'Fertilizer', weight: 30000, rate: 19800, status: 'Bidding', postedBy: 'Nitrogen Chemicals', date: '2024-06-17' },
  { id: 'LOAD-1005', origin: 'Lusaka', destination: 'Mongu', material: 'Building Supplies', weight: 18000, rate: 16400, status: 'Open', postedBy: 'Lafarge Zambia', date: '2024-06-18' },
  { id: 'LOAD-1006', origin: 'Solwezi', destination: 'Lusaka', material: 'Copper Cathodes', weight: 35000, rate: 28500, status: 'In Transit', postedBy: 'First Quantum', date: '2024-06-18' },
  { id: 'LOAD-1007', origin: 'Chipata', destination: 'Lusaka', material: 'Soybeans', weight: 22000, rate: 14300, status: 'Delivered', postedBy: 'Eastern Province Farmers', date: '2024-06-13' },
  { id: 'LOAD-1008', origin: 'Lusaka', destination: 'Livingstone', material: 'Fuel', weight: 40000, rate: 19200, status: 'Assigned', postedBy: 'PUMA Energy', date: '2024-06-17' },
  { id: 'LOAD-1009', origin: 'Mansa', destination: 'Ndola', material: 'Salt', weight: 26000, rate: 9800, status: 'Delivered', postedBy: 'National Milling', date: '2024-06-12' },
  { id: 'LOAD-1010', origin: 'Lusaka', destination: 'Kasama', material: 'Steel Rods', weight: 33000, rate: 25400, status: 'Bidding', postedBy: 'Trade Kings', date: '2024-06-16' },
  { id: 'LOAD-1011', origin: 'Ndola', destination: 'Kitwe', material: 'Sugar', weight: 24000, rate: 7600, status: 'Open', postedBy: 'Zambia Sugar', date: '2024-06-18' },
  { id: 'LOAD-1012', origin: 'Kitwe', destination: 'Mansa', material: 'Machinery Parts', weight: 15000, rate: 18700, status: 'In Transit', postedBy: 'Kalumbila Mines', date: '2024-06-15' },
  { id: 'LOAD-1013', origin: 'Livingstone', destination: 'Lusaka', material: 'Tobacco', weight: 20000, rate: 16500, status: 'Cancelled', postedBy: 'Tobacco Board of ZM', date: '2024-06-11' },
  { id: 'LOAD-1014', origin: 'Lusaka', destination: 'Solwezi', material: 'Electronics', weight: 8000, rate: 22300, status: 'Assigned', postedBy: 'Samsung Zambia', date: '2024-06-17' },
  { id: 'LOAD-1015', origin: 'Mongu', destination: 'Lusaka', material: 'Fish', weight: 12000, rate: 13100, status: 'Open', postedBy: 'Zambezi Fisheries', date: '2024-06-18' },
];

export type UserRoleLabel = 'Cargo Owner' | 'Haulier' | 'Admin';

interface MockUser {
  id: string;
  name: string;
  company: string;
  role: UserRoleLabel;
  phone: string;
  location: string;
  verified: boolean;
  joined: string;
}

const mockUsers: MockUser[] = [
  { id: 'USR-001', name: 'John Mwansa', company: 'Lusaka Haulage Ltd', role: 'Haulier', phone: '+260 96 1234567', location: 'Lusaka', verified: true, joined: '2024-01-15' },
  { id: 'USR-002', name: 'Sarah Banda', company: 'Copperbelt Transport', role: 'Haulier', phone: '+260 97 2345678', location: 'Kitwe', verified: true, joined: '2024-02-03' },
  { id: 'USR-003', name: 'Emmanuel Phiri', company: 'Phiri Logistics', role: 'Cargo Owner', phone: '+260 95 3456789', location: 'Ndola', verified: false, joined: '2024-03-10' },
  { id: 'USR-004', name: 'Grace Tembo', company: 'Eastern Hauliers', role: 'Haulier', phone: '+260 96 4567890', location: 'Chipata', verified: true, joined: '2024-01-28' },
  { id: 'USR-005', name: 'David Zulu', company: 'Zulu Trading', role: 'Cargo Owner', phone: '+260 97 5678901', location: 'Livingstone', verified: true, joined: '2024-02-20' },
  { id: 'USR-006', name: 'Chileshe Mutale', company: 'North West Carriers', role: 'Haulier', phone: '+260 95 6789012', location: 'Solwezi', verified: false, joined: '2024-04-05' },
  { id: 'USR-007', name: 'Mary Kapenda', company: 'Kapenda Farms', role: 'Cargo Owner', phone: '+260 96 7890123', location: 'Mongu', verified: true, joined: '2023-12-18' },
  { id: 'USR-008', name: 'Peter Lungu', company: 'Lungu Bros Transport', role: 'Haulier', phone: '+260 97 8901234', location: 'Lusaka', verified: true, joined: '2024-03-22' },
  { id: 'USR-009', name: 'Joseph Bwalya', company: 'Zambia Grain Co.', role: 'Cargo Owner', phone: '+260 95 9012345', location: 'Lusaka', verified: true, joined: '2023-11-08' },
  { id: 'USR-010', name: 'Alice Mbewe', company: 'Admin', role: 'Admin', phone: '+260 96 0123456', location: 'Lusaka', verified: true, joined: '2023-10-01' },
];

const activityItems = [
  { id: 'ACT-1', type: 'load' as const, description: 'New load: Lusaka → Ndola (Copper Ore, 32t)', timestamp: '2m ago' },
  { id: 'ACT-2', type: 'bid' as const, description: 'Bid accepted on #LOAD-1008 — Peter Lungu', timestamp: '15m ago' },
  { id: 'ACT-3', type: 'verify' as const, description: 'User verified: Chileshe Mutale', timestamp: '32m ago' },
  { id: 'ACT-4', type: 'payment' as const, description: 'Payment received: ZMW 18,500 — LOAD-1001', timestamp: '1h ago' },
  { id: 'ACT-5', type: 'alert' as const, description: 'LOAD-1013 cancelled by shipper', timestamp: '2h ago' },
  { id: 'ACT-6', type: 'load' as const, description: 'New load: Mongu → Lusaka (Fish, 12t)', timestamp: '3h ago' },
  { id: 'ACT-7', type: 'review' as const, description: '5-star review from David Zulu for Sarah Banda', timestamp: '4h ago' },
  { id: 'ACT-8', type: 'message' as const, description: 'Dispute raised on LOAD-1006 delivery', timestamp: '5h ago' },
];

/* ------------------------------------------------------------------ */
/*  Status Badge Helpers                                              */
/* ------------------------------------------------------------------ */

const statusColors: Record<ExtendedLoadStatus, string> = {
  Open: '#E85D24',
  Bidding: '#2563EB',
  Assigned: '#7C3AED',
  'In Transit': '#D97706',
  Delivered: '#16A34A',
  Cancelled: '#DC2626',
};

const statusBg: Record<ExtendedLoadStatus, string> = {
  Open: '#E85D2415',
  Bidding: '#2563EB15',
  Assigned: '#7C3AED15',
  'In Transit': '#D9770615',
  Delivered: '#16A34A15',
  Cancelled: '#DC262615',
};

function StatusBadge({ status }: { status: ExtendedLoadStatus }) {
  return (
    <span
      className="inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
      style={{
        backgroundColor: statusBg[status],
        color: statusColors[status],
        borderRadius: 0,
      }}
    >
      {status}
    </span>
  );
}

const roleColors: Record<UserRoleLabel, string> = {
  'Cargo Owner': '#E85D24',
  Haulier: '#1A2E1A',
  Admin: '#7C3AED',
};

const roleBg: Record<UserRoleLabel, string> = {
  'Cargo Owner': '#E85D2415',
  Haulier: '#1A2E1A15',
  Admin: '#7C3AED15',
};

function RoleBadge({ role }: { role: UserRoleLabel }) {
  return (
    <span
      className="inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
      style={{
        backgroundColor: roleBg[role],
        color: roleColors[role],
        borderRadius: 0,
      }}
    >
      {role}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Pagination Hook                                                   */
/* ------------------------------------------------------------------ */

function usePagination<T>(items: T[], pageSize: number) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(items.length / pageSize);
  const paginated = items.slice((page - 1) * pageSize, page * pageSize);
  return { page, setPage, totalPages, paginated };
}

/* ------------------------------------------------------------------ */
/*  Custom Chart Tooltip                                              */
/* ------------------------------------------------------------------ */

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="bg-white border border-black/10 px-3 py-2 shadow-lg"
        style={{ borderRadius: 0 }}
      >
        {label && <p className="text-xs text-[#1A2E1A]/60 font-mono mb-1">{label}</p>}
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-sm font-semibold text-[#1A2E1A]">
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

/* ================================================================== */
/*  MAIN DASHBOARD COMPONENT                                          */
/* ================================================================== */

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<SidebarTab>('overview');

  return (
    <div className="flex min-h-screen bg-[#F7F2EA]">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-[#F7F2EA]/95 backdrop-blur-sm border-b border-black/[0.06] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-[#1A2E1A] capitalize font-sans">
              {activeTab === 'overview' ? 'Dashboard Overview' : activeTab}
            </h2>
          </div>
          <p className="text-xs font-mono text-[#1A2E1A]/40">
            {new Date().toLocaleDateString('en-ZM', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'loads' && <LoadsTab />}
          {activeTab === 'users' && <UsersTab />}
          {activeTab === 'analytics' && <AnalyticsTab />}
        </div>
      </main>
    </div>
  );
}

/* ================================================================== */
/*  OVERVIEW TAB                                                      */
/* ================================================================== */

import {
  Truck,
  Users as UsersIcon,
  TrendingUp,
  ShieldAlert,
} from 'lucide-react';

function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <StatsCard
          icon={Truck}
          value="1,248"
          label="Total Loads"
          trend={{ direction: 'up', value: '12.5%' }}
        />
        <StatsCard
          icon={UsersIcon}
          value="112"
          label="Active Hauliers"
          trend={{ direction: 'up', value: '8.2%' }}
        />
        <StatsCard
          icon={TrendingUp}
          value="ZMW 1.84M"
          label="Revenue"
          trend={{ direction: 'up', value: '23.1%' }}
        />
        <StatsCard
          icon={ShieldAlert}
          value="7"
          label="Pending Verifications"
          trend={{ direction: 'down', value: '3' }}
        />
      </motion.div>

      {/* Charts Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        <ChartCard title="Loads Over Time (30 Days)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={loadsOverTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: 'Space Mono' }} />
              <YAxis tick={{ fontSize: 11, fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="loads"
                stroke="#E85D24"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#E85D24' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Routes by Revenue (ZMW)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topRoutesData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis type="number" tick={{ fontSize: 11, fontFamily: 'Space Mono' }} />
              <YAxis dataKey="route" type="category" width={130} tick={{ fontSize: 10, fontFamily: 'DM Sans' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#1A2E1A" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Users by Role">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={usersByRoleData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
              >
                {usersByRoleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                iconType="square"
                iconSize={10}
                wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Load Status Breakdown">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={loadStatusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis dataKey="status" tick={{ fontSize: 11, fontFamily: 'DM Sans' }} />
              <YAxis tick={{ fontSize: 11, fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#E85D24" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <ActivityFeed items={activityItems} />
      </motion.div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="bg-white border border-black/[0.06] p-5"
      style={{ borderRadius: 0 }}
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1A2E1A] mb-4">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ================================================================== */
/*  LOADS TAB                                                         */
/* ================================================================== */

function LoadsTab() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    return mockLoads.filter((l) => {
      const matchSearch =
        l.id.toLowerCase().includes(search.toLowerCase()) ||
        l.origin.toLowerCase().includes(search.toLowerCase()) ||
        l.destination.toLowerCase().includes(search.toLowerCase()) ||
        l.material.toLowerCase().includes(search.toLowerCase()) ||
        l.postedBy.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' || l.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  const { page, setPage, totalPages, paginated } = usePagination(filtered, 10);

  const statusOptions: (ExtendedLoadStatus | 'All')[] = [
    'All',
    'Open',
    'Bidding',
    'Assigned',
    'In Transit',
    'Delivered',
    'Cancelled',
  ];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A2E1A]/30" size={16} />
          <Input
            placeholder="Search loads..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 bg-white border-black/[0.06] text-sm"
            style={{ borderRadius: 0 }}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 bg-white border border-black/[0.06] text-sm text-[#1A2E1A] focus:outline-none focus:border-[#E85D24]"
          style={{ borderRadius: 0 }}
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div
        className="bg-white border border-black/[0.06] overflow-x-auto"
        style={{ borderRadius: 0 }}
      >
        <Table>
          <TableHeader>
            <TableRow className="border-b border-black/[0.06] hover:bg-transparent">
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">ID</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Route</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Material</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Weight</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Rate (ZMW)</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Status</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Posted By</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-sm text-[#1A2E1A]/40">
                  No loads found.
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((load) => (
                <TableRow
                  key={load.id}
                  className="border-b border-black/[0.04] hover:bg-[#F7F2EA] transition-colors"
                >
                  <TableCell className="font-mono text-xs text-[#E85D24]">{load.id}</TableCell>
                  <TableCell className="text-sm text-[#1A2E1A]">
                    {load.origin} <span className="text-[#1A2E1A]/30">→</span> {load.destination}
                  </TableCell>
                  <TableCell className="text-sm text-[#1A2E1A]/70">{load.material}</TableCell>
                  <TableCell className="text-sm font-mono text-[#1A2E1A]/70">{load.weight.toLocaleString()} kg</TableCell>
                  <TableCell className="text-sm font-mono text-[#1A2E1A]">ZMW {load.rate.toLocaleString()}</TableCell>
                  <TableCell><StatusBadge status={load.status} /></TableCell>
                  <TableCell className="text-sm text-[#1A2E1A]/70">{load.postedBy}</TableCell>
                  <TableCell className="text-xs font-mono text-[#1A2E1A]/40">{load.date}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#1A2E1A]/40 font-mono">
            Showing {(page - 1) * 10 + 1}-{Math.min(page * 10, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="p-2 border border-black/[0.06] bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA] transition-colors"
              style={{ borderRadius: 0 }}
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`min-w-[36px] h-[36px] border text-xs font-mono transition-colors ${
                  p === page
                    ? 'bg-[#E85D24] border-[#E85D24] text-white'
                    : 'bg-white border-black/[0.06] text-[#1A2E1A] hover:bg-[#F7F2EA]'
                }`}
                style={{ borderRadius: 0 }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="p-2 border border-black/[0.06] bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA] transition-colors"
              style={{ borderRadius: 0 }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/*  USERS TAB                                                         */
/* ================================================================== */

function UsersTab() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [users, setUsers] = useState(mockUsers);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.company.toLowerCase().includes(search.toLowerCase()) ||
        u.phone.includes(search);
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      return matchSearch && matchRole;
    });
  }, [search, roleFilter, users]);

  const { page, setPage, totalPages, paginated } = usePagination(filtered, 10);

  const toggleVerified = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, verified: !u.verified } : u))
    );
  };

  const roleOptions: (UserRoleLabel | 'All')[] = ['All', 'Cargo Owner', 'Haulier', 'Admin'];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A2E1A]/30" size={16} />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 bg-white border-black/[0.06] text-sm"
            style={{ borderRadius: 0 }}
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 bg-white border border-black/[0.06] text-sm text-[#1A2E1A] focus:outline-none focus:border-[#E85D24]"
          style={{ borderRadius: 0 }}
        >
          {roleOptions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div
        className="bg-white border border-black/[0.06] overflow-x-auto"
        style={{ borderRadius: 0 }}
      >
        <Table>
          <TableHeader>
            <TableRow className="border-b border-black/[0.06] hover:bg-transparent">
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Name</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Company</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Role</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Phone</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Location</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Verified</TableHead>
              <TableHead className="text-[11px] uppercase tracking-wider font-semibold text-[#1A2E1A]/60">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-sm text-[#1A2E1A]/40">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((user) => (
                <TableRow
                  key={user.id}
                  className="border-b border-black/[0.04] hover:bg-[#F7F2EA] transition-colors"
                >
                  <TableCell className="text-sm font-medium text-[#1A2E1A]">{user.name}</TableCell>
                  <TableCell className="text-sm text-[#1A2E1A]/70">{user.company}</TableCell>
                  <TableCell><RoleBadge role={user.role} /></TableCell>
                  <TableCell className="text-xs font-mono text-[#1A2E1A]/60">{user.phone}</TableCell>
                  <TableCell className="text-sm text-[#1A2E1A]/70">{user.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={user.verified}
                        onCheckedChange={() => toggleVerified(user.id)}
                        className="data-[state=checked]:bg-[#E85D24]"
                      />
                      {user.verified ? (
                        <Check size={14} className="text-green-600" />
                      ) : (
                        <X size={14} className="text-[#1A2E1A]/30" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-mono text-[#1A2E1A]/40">{user.joined}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#1A2E1A]/40 font-mono">
            Showing {(page - 1) * 10 + 1}-{Math.min(page * 10, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="p-2 border border-black/[0.06] bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA] transition-colors"
              style={{ borderRadius: 0 }}
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`min-w-[36px] h-[36px] border text-xs font-mono transition-colors ${
                  p === page
                    ? 'bg-[#E85D24] border-[#E85D24] text-white'
                    : 'bg-white border-black/[0.06] text-[#1A2E1A] hover:bg-[#F7F2EA]'
                }`}
                style={{ borderRadius: 0 }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="p-2 border border-black/[0.06] bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA] transition-colors"
              style={{ borderRadius: 0 }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/*  ANALYTICS TAB                                                     */
/* ================================================================== */

function AnalyticsTab() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <ChartCard title="Loads Over Time (30 Days)">
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={loadsOverTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fontFamily: 'Space Mono' }} />
              <YAxis tick={{ fontSize: 12, fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <Line
                type="monotone"
                dataKey="loads"
                name="Loads Posted"
                stroke="#E85D24"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, fill: '#E85D24' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Routes by Revenue (ZMW)">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={topRoutesData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis type="number" tick={{ fontSize: 12, fontFamily: 'Space Mono' }} />
              <YAxis dataKey="route" type="category" width={140} tick={{ fontSize: 11, fontFamily: 'DM Sans' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <Bar dataKey="revenue" name="Revenue (ZMW)" fill="#1A2E1A" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Users by Role">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={usersByRoleData}
                cx="50%"
                cy="45%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }

              >
                {usersByRoleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                iconType="square"
                iconSize={12}
                wrapperStyle={{ fontSize: 13, fontFamily: 'DM Sans', paddingTop: '16px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Load Status Breakdown">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={loadStatusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6DDD0" />
              <XAxis dataKey="status" tick={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <YAxis tick={{ fontSize: 12, fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans' }} />
              <Bar dataKey="count" name="Number of Loads" fill="#E85D24" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>
    </div>
  );
}

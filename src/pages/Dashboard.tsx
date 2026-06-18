import { useState, useMemo } from 'react';
import {
  Truck,
  Users,
  Wallet,
  ShieldAlert,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import StatsCard from '@/components/dashboard/StatsCard';
import Sidebar from '@/components/dashboard/Sidebar';
import ActivityFeed from '@/components/dashboard/ActivityFeed';

/* ── Mock Data ─────────────────────────────────────────────────────── */

const loadsOverTime = [
  { day: '01', loads: 3 }, { day: '02', loads: 5 }, { day: '03', loads: 2 },
  { day: '04', loads: 7 }, { day: '05', loads: 4 }, { day: '06', loads: 6 },
  { day: '07', loads: 3 }, { day: '08', loads: 8 }, { day: '09', loads: 5 },
  { day: '10', loads: 6 }, { day: '11', loads: 4 }, { day: '12', loads: 9 },
  { day: '13', loads: 7 }, { day: '14', loads: 5 }, { day: '15', loads: 6 },
  { day: '16', loads: 8 }, { day: '17', loads: 4 }, { day: '18', loads: 7 },
  { day: '19', loads: 5 }, { day: '20', loads: 9 }, { day: '21', loads: 6 },
  { day: '22', loads: 8 }, { day: '23', loads: 5 }, { day: '24', loads: 7 },
  { day: '25', loads: 4 }, { day: '26', loads: 6 }, { day: '27', loads: 8 },
  { day: '28', loads: 5 }, { day: '29', loads: 7 }, { day: '30', loads: 9 },
];

const routeRevenue = [
  { route: 'Lusaka-Ndola', revenue: 125000 },
  { route: 'Lusaka-Kitwe', revenue: 98000 },
  { route: 'Lusaka-Solwezi', revenue: 87000 },
  { route: 'Lusaka-Livingstone', revenue: 76000 },
  { route: 'Lusaka-Chipata', revenue: 64000 },
];

const usersByRole = [
  { name: 'Cargo Owners', value: 68, color: '#E85D24' },
  { name: 'Hauliers', value: 124, color: '#1A2E1A' },
  { name: 'Admin', value: 8, color: '#D4E0D1' },
];

const statusBreakdown = [
  { status: 'Open', count: 24 },
  { status: 'Bidding', count: 12 },
  { status: 'Assigned', count: 8 },
  { status: 'In Transit', count: 15 },
  { status: 'Delivered', count: 42 },
];

const STATUS_COLORS: Record<string, string> = {
  open: '#E85D24',
  bidding: '#3B82F6',
  assigned: '#8B5CF6',
  'in_transit': '#F59E0B',
  delivered: '#10B981',
  cancelled: '#EF4444',
};

interface LoadRecord {
  id: string;
  route: string;
  material: string;
  weight: number;
  rate: number;
  status: string;
  postedBy: string;
  date: string;
}

const loadsData: LoadRecord[] = [
  { id: 'LD-240601', route: 'Lusaka → Ndola', material: 'Cement', weight: 30, rate: 4500, status: 'open', postedBy: 'Lafarge Zambia', date: '2026-06-17' },
  { id: 'LD-240602', route: 'Kitwe → Lusaka', material: 'Copper Ore', weight: 28, rate: 5200, status: 'bidding', postedBy: 'Mopani Copper', date: '2026-06-17' },
  { id: 'LD-240603', route: 'Lusaka → Livingstone', material: 'Building Materials', weight: 22, rate: 6100, status: 'assigned', postedBy: 'BuildZambia Ltd', date: '2026-06-16' },
  { id: 'LD-240604', route: 'Ndola → Mansa', material: 'Hardware', weight: 8, rate: 3800, status: 'open', postedBy: 'Trade Kings', date: '2026-06-16' },
  { id: 'LD-240605', route: 'Chingola → Lusaka', material: 'Copper Cathode', weight: 25, rate: 4900, status: 'in_transit', postedBy: 'Konkola Copper', date: '2026-06-15' },
  { id: 'LD-240606', route: 'Lusaka → Chipata', material: 'Maize', weight: 15, rate: 5800, status: 'open', postedBy: 'ZamSeed Co.', date: '2026-06-15' },
  { id: 'LD-240607', route: 'Livingstone → Lusaka', material: 'Tourism Supplies', weight: 5, rate: 4500, status: 'delivered', postedBy: 'AVANI Hotels', date: '2026-06-14' },
  { id: 'LD-240608', route: 'Mongu → Lusaka', material: 'Rice', weight: 20, rate: 6800, status: 'bidding', postedBy: 'Western Rice Mill', date: '2026-06-14' },
  { id: 'LD-240609', route: 'Kasama → Lusaka', material: 'Beans', weight: 15, rate: 8200, status: 'open', postedBy: 'Northern Agro', date: '2026-06-13' },
  { id: 'LD-240610', route: 'Kabwe → Lusaka', material: 'Limestone', weight: 30, rate: 2800, status: 'in_transit', postedBy: 'Lime Zambia', date: '2026-06-13' },
  { id: 'LD-240611', route: 'Solwezi → Lusaka', material: 'Copper Ore', weight: 35, rate: 7200, status: 'assigned', postedBy: 'Kansanshi Mining', date: '2026-06-12' },
  { id: 'LD-240612', route: 'Mazabuka → Lusaka', material: 'Sugar', weight: 25, rate: 3100, status: 'delivered', postedBy: 'Zambia Sugar', date: '2026-06-12' },
  { id: 'LD-240613', route: 'Lusaka → Kasama', material: 'Diesel', weight: 24, rate: 9500, status: 'open', postedBy: 'PUMA Energy', date: '2026-06-11' },
  { id: 'LD-240614', route: 'Chipata → Lusaka', material: 'Soya', weight: 18, rate: 5600, status: 'delivered', postedBy: 'Eastern Soya', date: '2026-06-11' },
  { id: 'LD-240615', route: 'Lusaka → Mongu', material: 'Steel', weight: 22, rate: 7100, status: 'cancelled', postedBy: 'ZamSteel Ltd', date: '2026-06-10' },
];

interface UserRecord {
  id: string;
  name: string;
  company: string;
  role: string;
  phone: string;
  location: string;
  verified: boolean;
  joined: string;
}

const usersData: UserRecord[] = [
  { id: 'U001', name: 'John Mwansa', company: 'Lusaka Haulage Ltd', role: 'Haulier', phone: '+260 97 123 4567', location: 'Lusaka', verified: true, joined: '2025-03-15' },
  { id: 'U002', name: 'Sarah Banda', company: 'Copperbelt Transport', role: 'Haulier', phone: '+260 96 234 5678', location: 'Ndola', verified: true, joined: '2025-04-22' },
  { id: 'U003', name: 'Emmanuel Phiri', company: 'Phiri Logistics', role: 'Cargo Owner', phone: '+260 95 345 6789', location: 'Kitwe', verified: false, joined: '2025-05-10' },
  { id: 'U004', name: 'Grace Tembo', company: 'Eastern Haulage', role: 'Haulier', phone: '+260 97 456 7890', location: 'Chipata', verified: true, joined: '2025-06-01' },
  { id: 'U005', name: 'David Zulu', company: 'Zulu Construction', role: 'Cargo Owner', phone: '+260 96 567 8901', location: 'Lusaka', verified: true, joined: '2025-06-18' },
  { id: 'U006', name: 'Mary Lungu', company: 'Northern Freight', role: 'Haulier', phone: '+260 95 678 9012', location: 'Kasama', verified: false, joined: '2025-07-05' },
  { id: 'U007', name: 'Peter Nkhoma', company: 'Nkhoma Cement', role: 'Cargo Owner', phone: '+260 97 789 0123', location: 'Kabwe', verified: true, joined: '2025-07-20' },
  { id: 'U008', name: 'Esther Mulenga', company: 'Mulenga Transport', role: 'Haulier', phone: '+260 96 890 1234', location: 'Livingstone', verified: true, joined: '2025-08-12' },
  { id: 'U009', name: 'James Bwalya', company: 'Solwezi Logistics', role: 'Cargo Owner', phone: '+260 95 901 2345', location: 'Solwezi', verified: false, joined: '2025-09-01' },
  { id: 'U010', name: 'Cecilia Kapambwe', company: 'Kapambwe Haulage', role: 'Haulier', phone: '+260 97 012 3456', location: 'Mongu', verified: true, joined: '2025-09-25' },
];

const activities = [
  { id: 'a1', type: 'load' as const, message: 'New load posted: Lusaka → Ndola, 30t Cement', time: '5 min ago' },
  { id: 'a2', type: 'bid' as const, message: 'Bid accepted on load #LD-240603 (ZMW 6,100)', time: '12 min ago' },
  { id: 'a3', type: 'user' as const, message: 'User verified: John Mwansa (Lusaka Haulage)', time: '28 min ago' },
  { id: 'a4', type: 'payment' as const, message: 'Payment released: ZMW 5,400 for load #LD-240607', time: '1 hr ago' },
  { id: 'a5', type: 'delivery' as const, message: 'Load delivered: Livingstone → Lusaka, Tourism Supplies', time: '2 hrs ago' },
  { id: 'a6', type: 'load' as const, message: 'Urgent load posted: Lusaka → Solwezi, 20t Fertilizer', time: '3 hrs ago' },
  { id: 'a7', type: 'user' as const, message: 'New haulier registered: Grace Tembo (Eastern Haulage)', time: '4 hrs ago' },
  { id: 'a8', type: 'alert' as const, message: 'Dispute raised on load #LD-240615 (ZMW 7,100)', time: '5 hrs ago' },
];

/* ── Dashboard ─────────────────────────────────────────────────────── */

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  /* Loads table state */
  const [loadSearch, setLoadSearch] = useState('');
  const [loadStatusFilter, setLoadStatusFilter] = useState('all');
  const [loadPage, setLoadPage] = useState(1);
  const LOADS_PER_PAGE = 10;

  /* Users table state */
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userPage, setUserPage] = useState(1);
  const USERS_PER_PAGE = 10;

  const filteredLoads = useMemo(() => {
    let data = [...loadsData];
    if (loadSearch) {
      const q = loadSearch.toLowerCase();
      data = data.filter(
        (l) =>
          l.route.toLowerCase().includes(q) ||
          l.material.toLowerCase().includes(q) ||
          l.id.toLowerCase().includes(q)
      );
    }
    if (loadStatusFilter !== 'all') {
      data = data.filter((l) => l.status === loadStatusFilter);
    }
    return data;
  }, [loadSearch, loadStatusFilter]);

  const filteredUsers = useMemo(() => {
    let data = [...usersData];
    if (userSearch) {
      const q = userSearch.toLowerCase();
      data = data.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.company.toLowerCase().includes(q)
      );
    }
    if (userRoleFilter !== 'all') {
      data = data.filter((u) => u.role.toLowerCase() === userRoleFilter.toLowerCase());
    }
    return data;
  }, [userSearch, userRoleFilter]);

  const paginatedLoads = useMemo(() => {
    const start = (loadPage - 1) * LOADS_PER_PAGE;
    return filteredLoads.slice(start, start + LOADS_PER_PAGE);
  }, [filteredLoads, loadPage]);

  const paginatedUsers = useMemo(() => {
    const start = (userPage - 1) * USERS_PER_PAGE;
    return filteredUsers.slice(start, start + USERS_PER_PAGE);
  }, [filteredUsers, userPage]);

  const totalLoadPages = Math.ceil(filteredLoads.length / LOADS_PER_PAGE);
  const totalUserPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);

  return (
    <div className="flex min-h-screen bg-[#F7F2EA]">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 overflow-auto p-6 lg:p-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-['DM Sans'] text-3xl font-medium text-[#1A2E1A]">
            {activeTab === 'overview' && 'Dashboard Overview'}
            {activeTab === 'loads' && 'Load Management'}
            {activeTab === 'users' && 'User Management'}
            {activeTab === 'analytics' && 'Analytics'}
          </h1>
          <p className="mt-2 text-sm text-[#1A2E1A]/50">
            ZambiaLoad admin panel — manage loads, users, and track performance
          </p>
        </div>

        {/* ── Overview Tab ── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatsCard label="Total Loads" value="24" icon={Truck} trend={12} />
              <StatsCard label="Active Hauliers" value="124" icon={Users} trend={8} />
              <StatsCard label="Revenue (ZMW)" value="1,284,500" icon={Wallet} trend={15} />
              <StatsCard label="Pending Verifications" value="6" icon={ShieldAlert} trend={-3} />
            </div>

            {/* Charts + Activity */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              {/* Charts area */}
              <div className="xl:col-span-2 space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Loads Over Time */}
                  <div className="border border-black/5 bg-white p-5">
                    <h3 className="mb-4 font-['DM Sans'] text-sm font-medium text-[#1A2E1A]">
                      Loads Over Time
                    </h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <AreaChart data={loadsOverTime}>
                        <defs>
                          <linearGradient id="loadsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#E85D24" stopOpacity={0.2} />
                            <stop offset="100%" stopColor="#E85D24" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                        <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ border: 'none', borderRadius: 0, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Area type="monotone" dataKey="loads" stroke="#E85D24" fill="url(#loadsGrad)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Top Routes */}
                  <div className="border border-black/5 bg-white p-5">
                    <h3 className="mb-4 font-['DM Sans'] text-sm font-medium text-[#1A2E1A]">
                      Top Routes by Revenue
                    </h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={routeRevenue} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                        <XAxis type="number" tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
                        <YAxis dataKey="route" type="category" tick={{ fontSize: 11, fill: '#666' }} axisLine={false} tickLine={false} width={110} />
                        <Tooltip
                          contentStyle={{ border: 'none', borderRadius: 0, fontSize: 12 }}
                          formatter={(v: number) => [`ZMW ${v.toLocaleString()}`, 'Revenue']}
                        />
                        <Bar dataKey="revenue" fill="#1A2E1A" radius={[0, 2, 2, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Users by Role */}
                  <div className="border border-black/5 bg-white p-5">
                    <h3 className="mb-4 font-['DM Sans'] text-sm font-medium text-[#1A2E1A]">
                      Users by Role
                    </h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie data={usersByRole} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => `${name}: ${value}`}>
                          {usersByRole.map((_entry, i) => (
                            <Cell key={i} fill={usersByRole[i].color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ border: 'none', borderRadius: 0, fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Status Breakdown */}
                  <div className="border border-black/5 bg-white p-5">
                    <h3 className="mb-4 font-['DM Sans'] text-sm font-medium text-[#1A2E1A]">
                      Load Status Breakdown
                    </h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={statusBreakdown}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                        <XAxis dataKey="status" tick={{ fontSize: 11, fill: '#666' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ border: 'none', borderRadius: 0, fontSize: 12 }} />
                        <Bar dataKey="count" radius={[2, 2, 0, 0]} barSize={32}>
                          {statusBreakdown.map((_entry, i) => (
                            <Cell key={i} fill={Object.values(STATUS_COLORS)[i] || '#999'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="border border-black/5 bg-white p-5">
                <h3 className="mb-4 font-['DM Sans'] text-sm font-medium text-[#1A2E1A]">
                  Recent Activity
                </h3>
                <ActivityFeed activities={activities} />
              </div>
            </div>
          </div>
        )}

        {/* ── Loads Tab ── */}
        {activeTab === 'loads' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A2E1A]/30" />
                <input
                  type="text"
                  placeholder="Search by route, material, or ID..."
                  value={loadSearch}
                  onChange={(e) => { setLoadSearch(e.target.value); setLoadPage(1); }}
                  className="w-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1A2E1A] placeholder:text-[#1A2E1A]/30 focus:border-[#E85D24] focus:outline-none"
                />
              </div>
              <select
                value={loadStatusFilter}
                onChange={(e) => { setLoadStatusFilter(e.target.value); setLoadPage(1); }}
                className="border border-black/10 bg-white px-4 py-2.5 text-sm text-[#1A2E1A] focus:border-[#E85D24] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="bidding">Bidding</option>
                <option value="assigned">Assigned</option>
                <option value="in_transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* Table */}
            <div className="overflow-x-auto border border-black/5 bg-white">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/5 bg-[#F7F2EA]">
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">ID</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Route</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Material</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Weight</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Rate</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Status</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Posted By</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedLoads.map((load) => (
                    <tr key={load.id} className="border-b border-black/3 hover:bg-[#F7F2EA]/50 transition-colors">
                      <td className="px-4 py-3 font-['Space_Mono'] text-xs">{load.id}</td>
                      <td className="px-4 py-3">{load.route}</td>
                      <td className="px-4 py-3">{load.material}</td>
                      <td className="px-4 py-3">{load.weight}t</td>
                      <td className="px-4 py-3 font-['Space_Mono']">ZMW {load.rate.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span
                          className="px-2 py-1 text-xs font-medium text-white"
                          style={{ backgroundColor: STATUS_COLORS[load.status] || '#999' }}
                        >
                          {load.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#1A2E1A]/70">{load.postedBy}</td>
                      <td className="px-4 py-3 text-[#1A2E1A]/50">{load.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#1A2E1A]/50">
                Showing {paginatedLoads.length} of {filteredLoads.length} loads
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLoadPage((p) => Math.max(1, p - 1))}
                  disabled={loadPage === 1}
                  className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm text-[#1A2E1A]/60">
                  Page {loadPage} of {totalLoadPages}
                </span>
                <button
                  onClick={() => setLoadPage((p) => Math.min(totalLoadPages, p + 1))}
                  disabled={loadPage === totalLoadPages}
                  className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Users Tab ── */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A2E1A]/30" />
                <input
                  type="text"
                  placeholder="Search by name or company..."
                  value={userSearch}
                  onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }}
                  className="w-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1A2E1A] placeholder:text-[#1A2E1A]/30 focus:border-[#E85D24] focus:outline-none"
                />
              </div>
              <select
                value={userRoleFilter}
                onChange={(e) => { setUserRoleFilter(e.target.value); setUserPage(1); }}
                className="border border-black/10 bg-white px-4 py-2.5 text-sm text-[#1A2E1A] focus:border-[#E85D24] focus:outline-none"
              >
                <option value="all">All Roles</option>
                <option value="Haulier">Haulier</option>
                <option value="Cargo Owner">Cargo Owner</option>
              </select>
            </div>

            {/* Table */}
            <div className="overflow-x-auto border border-black/5 bg-white">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/5 bg-[#F7F2EA]">
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Name</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Company</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Role</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Phone</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Location</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Verified</th>
                    <th className="px-4 py-3 font-['DM_Sans'] font-medium text-[#1A2E1A]/60">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((user) => (
                    <tr key={user.id} className="border-b border-black/3 hover:bg-[#F7F2EA]/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-[#1A2E1A]">{user.name}</td>
                      <td className="px-4 py-3 text-[#1A2E1A]/70">{user.company}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs font-medium ${
                          user.role === 'Haulier'
                            ? 'bg-[#1A2E1A] text-white'
                            : 'bg-[#E85D24]/10 text-[#E85D24]'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-['Space_Mono'] text-xs">{user.phone}</td>
                      <td className="px-4 py-3">{user.location}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex h-2.5 w-2.5 ${user.verified ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                      </td>
                      <td className="px-4 py-3 text-[#1A2E1A]/50">{user.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#1A2E1A]/50">
                Showing {paginatedUsers.length} of {filteredUsers.length} users
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                  disabled={userPage === 1}
                  className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm text-[#1A2E1A]/60">
                  Page {userPage} of {totalUserPages}
                </span>
                <button
                  onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))}
                  disabled={userPage === totalUserPages}
                  className="flex h-8 w-8 items-center justify-center border border-black/10 bg-white text-[#1A2E1A] disabled:opacity-30 hover:bg-[#F7F2EA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Analytics Tab ── */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-black/5 bg-white p-6">
              <h3 className="mb-6 font-['DM_Sans'] text-sm font-medium text-[#1A2E1A]">Loads Over Time</h3>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={loadsOverTime}>
                  <defs>
                    <linearGradient id="loadsGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E85D24" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#E85D24" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: 'none', borderRadius: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="loads" stroke="#E85D24" fill="url(#loadsGrad2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="border border-black/5 bg-white p-6">
              <h3 className="mb-6 font-['DM_Sans'] text-sm font-medium text-[#1A2E1A]">Top Routes by Revenue</h3>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={routeRevenue} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="route" type="category" tick={{ fontSize: 12, fill: '#666' }} axisLine={false} tickLine={false} width={110} />
                  <Tooltip contentStyle={{ border: 'none', borderRadius: 0 }} formatter={(v: number) => [`ZMW ${v.toLocaleString()}`, 'Revenue']} />
                  <Bar dataKey="revenue" fill="#1A2E1A" radius={[0, 2, 2, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="border border-black/5 bg-white p-6">
              <h3 className="mb-6 font-['DM_Sans'] text-sm font-medium text-[#1A2E1A]">Users by Role</h3>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie data={usersByRole} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label={({ name, value }) => `${name}: ${value}`}>
                    {usersByRole.map((_entry, i) => (
                      <Cell key={i} fill={usersByRole[i].color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ border: 'none', borderRadius: 0 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="border border-black/5 bg-white p-6">
              <h3 className="mb-6 font-['DM_Sans'] text-sm font-medium text-[#1A2E1A]">Load Status Breakdown</h3>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={statusBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="status" tick={{ fontSize: 12, fill: '#666' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ border: 'none', borderRadius: 0 }} />
                  <Bar dataKey="count" radius={[2, 2, 0, 0]} barSize={40}>
                    {statusBreakdown.map((_entry, i) => (
                      <Cell key={i} fill={Object.values(STATUS_COLORS)[i] || '#999'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

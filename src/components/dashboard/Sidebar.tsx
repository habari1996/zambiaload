import { useState } from 'react';
import {
  LayoutDashboard,
  Truck,
  Users,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export type SidebarTab = 'overview' | 'loads' | 'users' | 'analytics';

interface SidebarProps {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
}

const navItems: { id: SidebarTab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'loads', label: 'Loads', icon: Truck },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <div>
          <h1 className="text-lg font-bold tracking-wider text-[#E85D24]">
            ZIKUYAMO
          </h1>
          <p className="text-[10px] tracking-[0.2em] text-white/50 font-mono uppercase">
            Admin Panel
          </p>
        </div>
        <button
          className="lg:hidden text-white/70 hover:text-white"
          onClick={() => setMobileOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 border-l-2 ${
                isActive
                  ? 'bg-[#E85D24]/10 border-[#E85D24] text-[#E85D24]'
                  : 'border-transparent text-white/60 hover:text-white hover:bg-white/5'
              }`}
              style={{ borderRadius: 0 }}
            >
              <Icon size={18} />
              <span className="font-sans">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-[10px] text-white/30 font-mono">
          ZambiaLoad Admin v1.0
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 bg-[#1A2E1A] text-white"
          style={{ borderRadius: 0 }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="lg:hidden fixed left-0 top-0 h-full w-[240px] bg-[#1A2E1A] z-50"
            style={{ borderRadius: 0 }}
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col w-[240px] h-screen sticky top-0 bg-[#1A2E1A]"
        style={{ borderRadius: 0 }}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Calendar,
  Route,
  Weight,
  Truck,
  ChevronDown,
  X,
  SlidersHorizontal,
  AlertCircle,
  Star,
  Clock,
  TrendingUp,
  Navigation,
  Bell,
  Loader2,
  Eye,
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { useLoads } from '@/hooks/useLoads';
import { useAuth } from '@/hooks/useAuth';
import type { Load } from '@/types';

/* ------------------------------------------------------------------ */
/*  CONSTANTS                                                          */
/* ------------------------------------------------------------------ */

const CITIES = ['Lusaka', 'Ndola', 'Kitwe', 'Livingstone', 'Kabwe', 'Solwezi', 'Chipata', 'Mansa', 'Mongu', 'Kasama', 'Chingola', 'Mufulira'];

const VEHICLE_TYPES = ['Any Vehicle', 'Flatbed', 'Tipper', 'Box Truck', 'Tanker', 'Dropside'];

const WEIGHT_CLASSES = ['Any Weight', '1-5t', '5-15t', '15-30t', '30t+'];

const MATERIAL_TYPES = ['Any Material', 'Cement', 'Copper Ore', 'Maize', 'Building Materials', 'Fertilizer', 'General Freight', 'Agriculture Supplies', 'Hardware Goods'];

const SORT_OPTIONS = [
  { label: 'Rate (Highest)', value: 'rate_desc' },
  { label: 'Rate (Lowest)', value: 'rate_asc' },
  { label: 'Distance (Nearest)', value: 'distance_asc' },
  { label: 'Distance (Farthest)', value: 'distance_desc' },
  { label: 'Date (Newest)', value: 'posted_at_desc' },
] as const;

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

function statusColor(status: Load['status']) {
  switch (status) {
    case 'Urgent':
      return { bg: '#DC2626', text: '#FFFFFF' };
    case 'Featured':
      return { bg: '#D4A017', text: '#FFFFFF' };
    default:
      return { bg: '#E85D24', text: '#FFFFFF' };
  }
}

function statusIcon(status: Load['status']) {
  switch (status) {
    case 'Urgent': return <AlertCircle size={12} />;
    case 'Featured': return <Star size={12} />;
    default: return null;
  }
}

/* ------------------------------------------------------------------ */
/*  LOADING SKELETON                                                   */
/* ------------------------------------------------------------------ */

function LoadCardSkeleton({ index }: { index: number }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: i * 0.06, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    }),
  };

  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
      className="bg-white border"
      style={{ borderLeftWidth: 3, borderLeftColor: '#E85D24', borderColor: 'rgba(0,0,0,0.06)', padding: 24 }}
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="hidden lg:flex flex-col items-end gap-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-8 w-32" />
          <div className="flex items-center gap-3 mt-1">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-28" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  LOAD DETAILS SHEET                                                 */
/* ------------------------------------------------------------------ */

function LoadDetailsSheet({ load, children }: { load: Load; children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [accepting, setAccepting] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const handleAccept = useCallback(async () => {
    if (!isAuthenticated) return;
    setAccepting(true);
    // Simulate API call for accepting
    await new Promise((r) => setTimeout(r, 800));
    setAccepting(false);
    setAccepted(true);
  }, [isAuthenticated]);

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto" style={{ backgroundColor: '#F7F2EA' }}>
        <SheetHeader>
          <SheetTitle className="text-forest" style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 500, letterSpacing: '-0.01em' }}>
            Load Details
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Status badge */}
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: statusColor(load.status).bg, color: statusColor(load.status).text }}
            >
              {statusIcon(load.status)}
              {load.status}
            </span>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-normal"
              style={{ backgroundColor: '#D4E0D1', color: '#1A2E1A' }}
            >
              <Navigation size={11} />
              ~{load.distance} km
            </span>
          </div>

          {/* Route */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50 mb-2">Route</p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-2xl font-medium" style={{ color: '#1A2E1A' }}>{load.origin}</span>
              <ArrowRight size={20} style={{ color: '#E85D24' }} />
              <span className="text-2xl font-medium" style={{ color: '#1A2E1A' }}>{load.destination}</span>
            </div>
          </div>

          {/* Cargo details */}
          <div className="border-t" style={{ borderColor: 'rgba(0,0,0,0.06)', paddingTop: 16 }}>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50 mb-3">Cargo Information</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Material</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Weight</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.weight} tonnes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Weight Class</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.weight_class}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Vehicle Required</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.vehicle_type}</span>
              </div>
            </div>
          </div>

          {/* Pickup details */}
          <div className="border-t" style={{ borderColor: 'rgba(0,0,0,0.06)', paddingTop: 16 }}>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50 mb-3">Pickup Details</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Pickup Date</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.pickup_date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#1A2E1A]/60">Posted</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{load.posted_at}</span>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="border-t" style={{ borderColor: 'rgba(0,0,0,0.06)', paddingTop: 16 }}>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50 mb-2">Rate</p>
            <p className="font-mono text-3xl font-normal" style={{ color: '#E85D24' }}>
              ZMW {load.rate.toLocaleString()}
            </p>
          </div>

          {/* Actions */}
          <div className="pt-4 space-y-3">
            {!isAuthenticated ? (
              <div className="text-center">
                <p className="text-sm text-[#1A2E1A]/60 mb-3">Sign in to accept this load</p>
                <button
                  className="w-full py-3 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: '#1A2E1A' }}
                  onClick={() => {/* TODO: Open auth modal */}}
                >
                  Sign In to Accept
                </button>
              </div>
            ) : accepted ? (
              <div className="text-center py-3 bg-[#D4E0D1]">
                <Check size={20} className="mx-auto text-[#1A2E1A] mb-1" />
                <p className="text-sm font-medium text-[#1A2E1A]">Load Accepted!</p>
              </div>
            ) : (
              <button
                onClick={handleAccept}
                disabled={accepting}
                className="w-full py-4 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                style={{ backgroundColor: '#E85D24' }}
              >
                {accepting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Accept Load'
                )}
              </button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* Small check icon component for sheet */
function Check({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function FindLoads() {
  const navigate = useNavigate();
  const { loads, isLoading, error, filters, setFilters, sortBy, setSortBy } = useLoads();
  const { isAuthenticated } = useAuth();

  /* Local UI state */
  const [visibleCount, setVisibleCount] = useState(8);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  /* Map hook filters to local select values for UI */
  const fromCity = filters.fromCity || '';
  const toCity = filters.toCity || '';
  const vehicleFilter = filters.vehicleType || 'Any Vehicle';
  const weightFilter = filters.weightClass || 'Any Weight';
  const materialFilter = filters.material || 'Any Material';

  const clearFilters = useCallback(() => {
    setFilters({});
    setVisibleCount(8);
  }, [setFilters]);

  const hasActiveFilters = fromCity || toCity || vehicleFilter !== 'Any Vehicle' || weightFilter !== 'Any Weight' || materialFilter !== 'Any Material';

  /* Update functions that call the hook */
  const updateFromCity = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, fromCity: value || undefined }));
    setVisibleCount(8);
  }, [setFilters]);

  const updateToCity = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, toCity: value || undefined }));
    setVisibleCount(8);
  }, [setFilters]);

  const updateVehicle = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, vehicleType: value }));
    setVisibleCount(8);
  }, [setFilters]);

  const updateWeight = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, weightClass: value }));
    setVisibleCount(8);
  }, [setFilters]);

  const updateMaterial = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, material: value }));
    setVisibleCount(8);
  }, [setFilters]);

  const updateSort = useCallback((value: string) => {
    setSortBy(value as typeof sortBy);
  }, [setSortBy]);

  const visibleLoads = loads.slice(0, visibleCount);
  const totalLoads = loads.length;

  const summaryStats = useMemo(() => {
    if (totalLoads === 0) return { avgRate: 0, urgentCount: 0, featuredCount: 0 };
    const avgRate = Math.round(loads.reduce((s, l) => s + l.rate, 0) / totalLoads);
    const urgentCount = loads.filter((l) => l.status === 'Urgent').length;
    const featuredCount = loads.filter((l) => l.status === 'Featured').length;
    return { avgRate, urgentCount, featuredCount };
  }, [loads, totalLoads]);

  /* Animation variants */
  const heroVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    }),
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: i * 0.06, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    }),
  };

  const sidebarVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1, x: 0,
      transition: { duration: 0.5, delay: 0.3, ease: [0.165, 0.84, 0.44, 1] as [number, number, number, number] },
    },
  };

  const filterBarVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    },
  };

  return (
    <div>
      {/* ============================================================ */}
      {/*  SECTION 2: Page Header                                     */}
      {/* ============================================================ */}
      <section style={{ backgroundColor: '#1A2E1A', paddingTop: 96 + 72, paddingBottom: 64 }}>
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <motion.h1
                className="text-white font-medium"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1, letterSpacing: '-0.02em' }}
                custom={0}
                initial="hidden"
                animate="visible"
                variants={heroVariants}
              >
                Available Loads
              </motion.h1>
              <motion.p
                className="mt-3"
                style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: 1.5, maxWidth: 560 }}
                custom={1}
                initial="hidden"
                animate="visible"
                variants={heroVariants}
              >
                Browse freight posted by cargo owners across Zambia. Filter by route, weight, or vehicle type.
              </motion.p>
            </div>
            <motion.div
              className="flex items-center gap-2 px-4 py-2 font-medium text-sm text-white"
              style={{ backgroundColor: 'rgba(232,93,36,0.9)' }}
              custom={2}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: {
                  opacity: 1, scale: 1,
                  transition: { duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
                },
              }}
            >
              <TrendingUp size={16} />
              {isLoading ? 'Loading...' : `${totalLoads} loads available now`}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 3: Filter Bar (sticky)                             */}
      {/* ============================================================ */}
      <motion.section
        className="sticky top-[72px] z-40 border-b"
        style={{ backgroundColor: '#F7F2EA', borderColor: 'rgba(0,0,0,0.08)' }}
        initial="hidden"
        animate="visible"
        variants={filterBarVariants}
      >
        <div className="mx-auto px-6 lg:px-10 py-4" style={{ maxWidth: 1440 }}>
          {/* Mobile: filter toggle */}
          <div className="lg:hidden flex items-center justify-between gap-3 mb-3">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
              style={{ backgroundColor: '#E85D24', color: '#FFFFFF' }}
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasActiveFilters && (
                <span className="ml-1 flex items-center justify-center rounded-full text-xs" style={{ width: 18, height: 18, backgroundColor: 'rgba(255,255,255,0.25)' }}>
                  !
                </span>
              )}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: '#1A2E1A', opacity: 0.6 }}>{totalLoads} results</span>
            </div>
          </div>

          {/* Desktop filters */}
          <div className="hidden lg:flex items-end gap-3 flex-wrap">
            {/* From city */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>From</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={fromCity}
                  onChange={(e) => updateFromCity(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 140 }}
                >
                  <option value="">Any City</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            {/* To city */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>To</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={toCity}
                  onChange={(e) => updateToCity(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 140 }}
                >
                  <option value="">Any City</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            {/* Vehicle type */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>Vehicle</label>
              <div className="relative">
                <Truck size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={vehicleFilter}
                  onChange={(e) => updateVehicle(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 155 }}
                >
                  {VEHICLE_TYPES.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            {/* Weight */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>Weight</label>
              <div className="relative">
                <Weight size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={weightFilter}
                  onChange={(e) => updateWeight(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 130 }}
                >
                  {WEIGHT_CLASSES.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            {/* Material */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>Material</label>
              <div className="relative">
                <SlidersHorizontal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={materialFilter}
                  onChange={(e) => updateMaterial(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 155 }}
                >
                  {MATERIAL_TYPES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            {/* Sort */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>Sort By</label>
              <div className="relative">
                <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
                <select
                  value={sortBy}
                  onChange={(e) => updateSort(e.target.value)}
                  className="appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
                  style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A', minWidth: 155 }}
                >
                  {SORT_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
              </div>
            </div>

            <div className="flex-1" />

            {/* Clear */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm font-normal transition-opacity hover:opacity-70"
                style={{ color: '#E85D24', paddingBottom: 8 }}
              >
                <X size={14} />
                Clear
              </button>
            )}

            {/* Result count */}
            <span className="text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.5, paddingBottom: 8 }}>
              {totalLoads} result{totalLoads !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Mobile filters panel */}
          <AnimatePresence>
            {showMobileFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="flex flex-col gap-3 pt-3">
                  <div className="grid grid-cols-2 gap-3">
                    <MobileSelect label="From" icon={<MapPin size={14} />} value={fromCity} onChange={updateFromCity} options={CITIES} placeholder="Any City" />
                    <MobileSelect label="To" icon={<MapPin size={14} />} value={toCity} onChange={updateToCity} options={CITIES} placeholder="Any City" />
                  </div>
                  <MobileSelect label="Vehicle" icon={<Truck size={14} />} value={vehicleFilter} onChange={updateVehicle} options={VEHICLE_TYPES} />
                  <MobileSelect label="Weight" icon={<Weight size={14} />} value={weightFilter} onChange={updateWeight} options={WEIGHT_CLASSES} />
                  <MobileSelect label="Material" icon={<SlidersHorizontal size={14} />} value={materialFilter} onChange={updateMaterial} options={MATERIAL_TYPES} />
                  <MobileSelect
                    label="Sort By"
                    icon={<Clock size={14} />}
                    value={sortBy}
                    onChange={updateSort}
                    options={SORT_OPTIONS.map((s) => s.label)}
                    optionValues={SORT_OPTIONS.map((s) => s.value)}
                  />
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="flex items-center justify-center gap-1 py-2 text-sm font-normal" style={{ color: '#E85D24' }}>
                      <X size={14} /> Clear all filters
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/*  SECTION 4: Load Listings Grid                               */}
      {/* ============================================================ */}
      <section className="py-10 lg:py-16">
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
          {/* Error banner */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mb-6 border bg-white p-4 flex items-center gap-3"
                style={{ borderColor: 'rgba(232,93,36,0.4)', borderLeftWidth: 4 }}
              >
                <AlertCircle size={18} style={{ color: '#E85D24', flexShrink: 0 }} />
                <p className="text-sm text-[#1A2E1A]/70">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Load Cards */}
            <div className="flex-1 min-w-0" style={{ maxWidth: '100%' }}>
              {isLoading ? (
                /* Loading skeletons */
                <div className="flex flex-col gap-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <LoadCardSkeleton key={i} index={i} />
                  ))}
                </div>
              ) : visibleLoads.length === 0 ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-20 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Route size={48} style={{ color: '#1A2E1A', opacity: 0.2 }} />
                  <h3 className="mt-4 text-xl font-medium" style={{ color: '#1A2E1A' }}>No loads found</h3>
                  <p className="mt-2 text-sm" style={{ color: '#1A2E1A', opacity: 0.6 }}>Try adjusting your filters to see more results.</p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.08em] text-white transition-all hover:opacity-90"
                    style={{ backgroundColor: '#E85D24' }}
                  >
                    Clear Filters
                  </button>
                </motion.div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence mode="popLayout">
                    {visibleLoads.map((load, i) => (
                      <LoadDetailsSheet key={load.id} load={load}>
                        <motion.div
                          layout
                          custom={i}
                          initial="hidden"
                          animate="visible"
                          variants={cardVariants}
                          whileHover={{ y: -2, transition: { duration: 0.25 } }}
                          className="group relative bg-white border cursor-pointer transition-all duration-300"
                          style={{
                            borderLeftWidth: 3,
                            borderLeftColor: '#E85D24',
                            borderColor: 'rgba(0,0,0,0.06)',
                            padding: '24px',
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232,93,36,0.3)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,0,0,0.06)';
                            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                          }}
                        >
                          {/* Card content */}
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            {/* Left: Route + Cargo */}
                            <div className="flex-1 min-w-0">
                              {/* Status badge */}
                              <div className="flex items-center gap-2 mb-3 flex-wrap">
                                <span
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium"
                                  style={{ backgroundColor: statusColor(load.status).bg, color: statusColor(load.status).text }}
                                >
                                  {statusIcon(load.status)}
                                  {load.status}
                                </span>
                                <span
                                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-normal"
                                  style={{ backgroundColor: '#D4E0D1', color: '#1A2E1A' }}
                                >
                                  <Navigation size={11} />
                                  ~{load.distance} km
                                </span>
                              </div>

                              {/* Route */}
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xl font-medium" style={{ color: '#1A2E1A' }}>{load.origin}</span>
                                <ArrowRight size={16} style={{ color: '#E85D24' }} />
                                <span className="text-xl font-medium" style={{ color: '#1A2E1A' }}>{load.destination}</span>
                              </div>

                              {/* Cargo details */}
                              <div className="mt-2 text-base font-normal" style={{ color: '#1A2E1A', opacity: 0.7 }}>
                                {load.weight}t {load.material} (Bulk)
                              </div>
                              <div className="mt-1 text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.5 }}>
                                Requires: {load.weight_class === '1-5t' ? '1-5 ton' : load.weight_class === '5-15t' ? '5-15 ton' : load.weight_class === '15-30t' ? '15-30 ton' : '30+ ton'} {load.vehicle_type}
                              </div>

                              {/* Mobile: show price + button */}
                              <div className="lg:hidden mt-4 flex items-center justify-between">
                                <span className="font-mono text-2xl font-normal" style={{ color: '#E85D24' }}>
                                  ZMW {load.rate.toLocaleString()}
                                </span>
                                <button
                                  className="px-5 py-2 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all active:scale-[0.98]"
                                  style={{ backgroundColor: '#E85D24' }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isAuthenticated) {
                                      navigate('/');
                                    }
                                  }}
                                >
                                  Accept
                                </button>
                              </div>
                            </div>

                            {/* Right: Meta + Price + Action (desktop) */}
                            <div className="hidden lg:flex flex-col items-end gap-3 text-right">
                              <div className="flex items-center gap-1.5 text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>
                                <Calendar size={14} />
                                {load.pickup_date}
                              </div>
                              <span className="font-mono text-3xl font-normal" style={{ color: '#E85D24' }}>
                                ZMW {load.rate.toLocaleString()}
                              </span>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-sm font-medium cursor-pointer transition-opacity hover:opacity-70 flex items-center gap-1" style={{ color: '#E85D24' }}>
                                  <Eye size={14} />
                                  View Details <ArrowRight size={14} />
                                </span>
                                <button
                                  className="px-5 py-2 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all hover:opacity-90 active:scale-[0.98]"
                                  style={{ backgroundColor: '#E85D24' }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isAuthenticated) {
                                      navigate('/');
                                    }
                                  }}
                                >
                                  Accept Load
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </LoadDetailsSheet>
                    ))}
                  </AnimatePresence>

                  {/* Load More */}
                  {visibleCount < totalLoads && (
                    <motion.div
                      className="flex justify-center mt-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <button
                        onClick={() => setVisibleCount((c) => c + 8)}
                        className="px-8 py-3 text-sm font-medium uppercase tracking-[0.06em] border transition-all hover:bg-forest hover:text-white active:scale-[0.98]"
                        style={{ borderColor: '#1A2E1A', color: '#1A2E1A', backgroundColor: 'transparent' }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.backgroundColor = '#1A2E1A';
                          (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                          (e.currentTarget as HTMLElement).style.color = '#1A2E1A';
                        }}
                      >
                        Load More
                      </button>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Sidebar (desktop) */}
            <motion.aside
              className="hidden lg:block"
              style={{ width: '35%', minWidth: 300 }}
              initial="hidden"
              animate="visible"
              variants={sidebarVariants}
            >
              <div className="sticky top-[140px]">
                {/* Mini Map Placeholder */}
                <div
                  className="relative overflow-hidden border"
                  style={{ height: 300, backgroundColor: '#E6DDD0', borderColor: 'rgba(0,0,0,0.08)' }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <MapPin size={36} style={{ color: '#1A2E1A', opacity: 0.25 }} />
                    <p className="mt-3 text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.5 }}>
                      Interactive map coming soon
                    </p>
                    <p className="mt-1 text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.35 }}>
                      Showing {totalLoads} loads across Zambia
                    </p>
                  </div>
                  {/* Decorative route dots */}
                  {[
                    { left: '28%', top: '55%' },
                    { left: '48%', top: '25%' },
                    { left: '55%', top: '35%' },
                    { left: '42%', top: '65%' },
                    { left: '18%', top: '30%' },
                    { left: '62%', top: '52%' },
                  ].map((pos, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full"
                      style={{
                        left: pos.left,
                        top: pos.top,
                        width: 8,
                        height: 8,
                        backgroundColor: '#E85D24',
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.7 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    />
                  ))}
                </div>

                {/* Summary Box */}
                <div
                  className="mt-6 bg-white border"
                  style={{ borderColor: 'rgba(0,0,0,0.06)', padding: 24 }}
                >
                  <h3 className="text-lg font-medium" style={{ color: '#1A2E1A', letterSpacing: '-0.01em' }}>Your Matches</h3>
                  <p className="mt-1 text-base font-normal" style={{ color: '#1A2E1A', opacity: 0.7 }}>
                    {totalLoads} loads match your filters
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="font-mono text-xl font-normal" style={{ color: '#E85D24' }}>
                      Avg: ZMW {summaryStats.avgRate.toLocaleString()}
                    </span>
                  </div>
                  {summaryStats.urgentCount > 0 && (
                    <div className="mt-2 flex items-center gap-1.5 text-sm" style={{ color: '#DC2626' }}>
                      <AlertCircle size={14} />
                      {summaryStats.urgentCount} urgent {summaryStats.urgentCount === 1 ? 'load' : 'loads'} need attention
                    </div>
                  )}
                  {summaryStats.featuredCount > 0 && (
                    <div className="mt-1 flex items-center gap-1.5 text-sm" style={{ color: '#D4A017' }}>
                      <Star size={14} />
                      {summaryStats.featuredCount} featured {summaryStats.featuredCount === 1 ? 'load' : 'loads'}
                    </div>
                  )}
                  <button
                    className="mt-5 w-full py-3 text-sm font-medium uppercase tracking-[0.06em] border transition-all hover:bg-forest hover:text-white active:scale-[0.98] flex items-center justify-center gap-2"
                    style={{ borderColor: '#1A2E1A', color: '#1A2E1A' }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = '#1A2E1A';
                      (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                      (e.currentTarget as HTMLElement).style.color = '#1A2E1A';
                    }}
                  >
                    <Bell size={14} />
                    Set Alert
                  </button>
                </div>

                {/* Quick Stats */}
                <div
                  className="mt-6 bg-white border"
                  style={{ borderColor: 'rgba(0,0,0,0.06)', padding: 24 }}
                >
                  <h3 className="text-lg font-medium mb-4" style={{ color: '#1A2E1A', letterSpacing: '-0.01em' }}>Popular Routes</h3>
                  {[
                    { route: 'Lusaka \u2192 Ndola', count: 6 },
                    { route: 'Lusaka \u2192 Chipata', count: 4 },
                    { route: 'Kitwe \u2192 Lusaka', count: 3 },
                  ].map((item) => (
                    <div key={item.route} className="flex items-center justify-between py-2 border-b last:border-b-0" style={{ borderColor: 'rgba(0,0,0,0.04)' }}>
                      <span className="text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.8 }}>{item.route}</span>
                      <span className="text-xs font-medium px-2 py-0.5" style={{ backgroundColor: '#D4E0D1', color: '#1A2E1A' }}>{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MOBILE SELECT HELPER                                               */
/* ------------------------------------------------------------------ */

function MobileSelect({
  label,
  icon,
  value,
  onChange,
  options,
  placeholder,
  optionValues,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  optionValues?: string[];
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ opacity: 0.4 }}>{icon}</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none pl-8 pr-8 py-2.5 text-sm font-normal border cursor-pointer focus:outline-none"
          style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(0,0,0,0.1)', color: '#1A2E1A' }}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt, i) => (
            <option key={opt} value={optionValues ? optionValues[i] : opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A2E1A', opacity: 0.4 }} />
      </div>
    </div>
  );
}

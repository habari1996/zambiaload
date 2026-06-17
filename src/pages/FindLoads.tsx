import { useState, useMemo, useCallback } from 'react';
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
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

interface Load {
  id: string;
  origin: string;
  destination: string;
  distance: number;
  material: string;
  weight: number;
  weightClass: string;
  vehicleType: string;
  rate: number;
  pickupDate: string;
  postedAt: string;
  status: 'Open' | 'Urgent' | 'Featured';
}

const LOADS_DATA: Load[] = [
  { id: '1', origin: 'Lusaka', destination: 'Ndola', distance: 325, material: 'Cement', weight: 30, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 4500, pickupDate: 'Today, 14:00', postedAt: '2 hours ago', status: 'Open' },
  { id: '2', origin: 'Kitwe', destination: 'Lusaka', distance: 288, material: 'Building Materials', weight: 15, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 3800, pickupDate: 'Tomorrow, 08:00', postedAt: '4 hours ago', status: 'Open' },
  { id: '3', origin: 'Ndola', destination: 'Livingstone', distance: 580, material: 'General Freight', weight: 25, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 6200, pickupDate: '2 days', postedAt: '1 hour ago', status: 'Featured' },
  { id: '4', origin: 'Lusaka', destination: 'Chipata', distance: 564, material: 'Agriculture Supplies', weight: 10, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 5800, pickupDate: 'Today, 16:00', postedAt: '30 mins ago', status: 'Open' },
  { id: '5', origin: 'Solwezi', destination: 'Lusaka', distance: 650, material: 'Copper Ore', weight: 20, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 5500, pickupDate: 'Tomorrow', postedAt: '3 hours ago', status: 'Urgent' },
  { id: '6', origin: 'Kabwe', destination: 'Ndola', distance: 145, material: 'Hardware Goods', weight: 5, weightClass: '1-5t', vehicleType: 'Dropside', rate: 1800, pickupDate: 'Today', postedAt: '5 hours ago', status: 'Open' },
  { id: '7', origin: 'Livingstone', destination: 'Lusaka', distance: 480, material: 'Maize', weight: 28, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 5400, pickupDate: '3 days', postedAt: '6 hours ago', status: 'Open' },
  { id: '8', origin: 'Chipata', destination: 'Lusaka', distance: 564, material: 'Fertilizer', weight: 12, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 4200, pickupDate: 'Tomorrow, 10:00', postedAt: '1 hour ago', status: 'Featured' },
  { id: '9', origin: 'Lusaka', destination: 'Solwezi', distance: 650, material: 'Copper Ore', weight: 30, weightClass: '30t+', vehicleType: 'Flatbed', rate: 7800, pickupDate: 'Today, 12:00', postedAt: '15 mins ago', status: 'Urgent' },
  { id: '10', origin: 'Ndola', destination: 'Kitwe', distance: 63, material: 'Cement', weight: 8, weightClass: '5-15t', vehicleType: 'Tipper', rate: 1200, pickupDate: 'Today, 18:00', postedAt: '45 mins ago', status: 'Open' },
  { id: '11', origin: 'Mansa', destination: 'Lusaka', distance: 420, material: 'Maize', weight: 18, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 4600, pickupDate: 'Tomorrow, 06:00', postedAt: '2 hours ago', status: 'Open' },
  { id: '12', origin: 'Lusaka', destination: 'Mongu', distance: 610, material: 'Building Materials', weight: 22, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 7100, pickupDate: '2 days', postedAt: '8 hours ago', status: 'Featured' },
  { id: '13', origin: 'Kasama', destination: 'Lusaka', distance: 850, material: 'Fertilizer', weight: 15, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 8200, pickupDate: 'This week', postedAt: '12 hours ago', status: 'Open' },
  { id: '14', origin: 'Lusaka', destination: 'Kabwe', distance: 140, material: 'Cement', weight: 6, weightClass: '5-15t', vehicleType: 'Tipper', rate: 1500, pickupDate: 'Today, 11:00', postedAt: '20 mins ago', status: 'Open' },
  { id: '15', origin: 'Chingola', destination: 'Lusaka', distance: 320, material: 'Copper Ore', weight: 26, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 4900, pickupDate: 'Tomorrow, 14:00', postedAt: '3 hours ago', status: 'Urgent' },
  { id: '16', origin: 'Lusaka', destination: 'Kasama', distance: 850, material: 'General Freight', weight: 14, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 7500, pickupDate: '3 days', postedAt: '1 day ago', status: 'Open' },
  { id: '17', origin: 'Mufulira', destination: 'Ndola', distance: 165, material: 'Hardware Goods', weight: 4, weightClass: '1-5t', vehicleType: 'Dropside', rate: 1400, pickupDate: 'Today, 15:00', postedAt: '1 hour ago', status: 'Open' },
  { id: '18', origin: 'Livingstone', destination: 'Solwezi', distance: 720, material: 'Maize', weight: 20, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 8500, pickupDate: 'This week', postedAt: '5 hours ago', status: 'Featured' },
  { id: '19', origin: 'Lusaka', destination: 'Mansa', distance: 420, material: 'Building Materials', weight: 16, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 4100, pickupDate: 'Tomorrow, 09:00', postedAt: '2 hours ago', status: 'Open' },
  { id: '20', origin: 'Chipata', destination: 'Ndola', distance: 610, material: 'Agriculture Supplies', weight: 11, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 5300, pickupDate: '2 days', postedAt: '4 hours ago', status: 'Open' },
  { id: '21', origin: 'Kabwe', destination: 'Livingstone', distance: 480, material: 'Cement', weight: 24, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 5600, pickupDate: 'Today, 13:00', postedAt: '10 mins ago', status: 'Urgent' },
  { id: '22', origin: 'Lusaka', destination: 'Chingola', distance: 320, material: 'Copper Ore', weight: 32, weightClass: '30t+', vehicleType: 'Flatbed', rate: 5200, pickupDate: 'Tomorrow', postedAt: '1 hour ago', status: 'Open' },
  { id: '23', origin: 'Mongu', destination: 'Lusaka', distance: 610, material: 'Fertilizer', weight: 13, weightClass: '5-15t', vehicleType: 'Box Truck', rate: 6800, pickupDate: '3 days', postedAt: '7 hours ago', status: 'Featured' },
  { id: '24', origin: 'Ndola', destination: 'Mansa', distance: 380, material: 'Maize', weight: 19, weightClass: '15-30t', vehicleType: 'Flatbed', rate: 4400, pickupDate: 'This week', postedAt: '9 hours ago', status: 'Open' },
];

const CITIES = ['Lusaka', 'Ndola', 'Kitwe', 'Livingstone', 'Kabwe', 'Solwezi', 'Chipata', 'Mansa', 'Mongu', 'Kasama', 'Chingola', 'Mufulira'];

const VEHICLE_TYPES = ['Any Vehicle', 'Flatbed', 'Tipper', 'Box Truck', 'Tanker', 'Dropside'];

const WEIGHT_CLASSES = ['Any Weight', '1-5t', '5-15t', '15-30t', '30t+'];

const MATERIAL_TYPES = ['Any Material', 'Cement', 'Copper Ore', 'Maize', 'Building Materials', 'Fertilizer', 'General Freight', 'Agriculture Supplies', 'Hardware Goods'];

const SORT_OPTIONS = [
  { label: 'Rate (Highest)', value: 'rate-high' },
  { label: 'Distance (Nearest)', value: 'distance-near' },
  { label: 'Date (Newest)', value: 'date-new' },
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
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function FindLoads() {
  /* Filters */
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('Any Vehicle');
  const [weightFilter, setWeightFilter] = useState('Any Weight');
  const [materialFilter, setMaterialFilter] = useState('Any Material');
  const [sortBy, setSortBy] = useState('rate-high');
  const [visibleCount, setVisibleCount] = useState(8);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const clearFilters = useCallback(() => {
    setFromCity('');
    setToCity('');
    setVehicleFilter('Any Vehicle');
    setWeightFilter('Any Weight');
    setMaterialFilter('Any Material');
    setSortBy('rate-high');
    setVisibleCount(8);
  }, []);

  const hasActiveFilters = fromCity || toCity || vehicleFilter !== 'Any Vehicle' || weightFilter !== 'Any Weight' || materialFilter !== 'Any Material';

  /* Filter + Sort logic */
  const filteredLoads = useMemo(() => {
    let result = [...LOADS_DATA];

    if (fromCity) {
      result = result.filter((l) => l.origin.toLowerCase().includes(fromCity.toLowerCase()));
    }
    if (toCity) {
      result = result.filter((l) => l.destination.toLowerCase().includes(toCity.toLowerCase()));
    }
    if (vehicleFilter !== 'Any Vehicle') {
      result = result.filter((l) => l.vehicleType === vehicleFilter);
    }
    if (weightFilter !== 'Any Weight') {
      result = result.filter((l) => l.weightClass === weightFilter);
    }
    if (materialFilter !== 'Any Material') {
      result = result.filter((l) => l.material === materialFilter);
    }

    switch (sortBy) {
      case 'rate-high':
        result.sort((a, b) => b.rate - a.rate);
        break;
      case 'distance-near':
        result.sort((a, b) => a.distance - b.distance);
        break;
      case 'date-new':
        result.sort((a, b) => parseInt(a.postedAt) - parseInt(b.postedAt) || 0);
        break;
      default:
        break;
    }

    return result;
  }, [fromCity, toCity, vehicleFilter, weightFilter, materialFilter, sortBy]);

  const visibleLoads = filteredLoads.slice(0, visibleCount);
  const totalLoads = filteredLoads.length;

  const summaryStats = useMemo(() => {
    if (totalLoads === 0) return { avgRate: 0, urgentCount: 0, featuredCount: 0 };
    const avgRate = Math.round(filteredLoads.reduce((s, l) => s + l.rate, 0) / totalLoads);
    const urgentCount = filteredLoads.filter((l) => l.status === 'Urgent').length;
    const featuredCount = filteredLoads.filter((l) => l.status === 'Featured').length;
    return { avgRate, urgentCount, featuredCount };
  }, [filteredLoads, totalLoads]);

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
              {totalLoads} loads available now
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
                  onChange={(e) => setFromCity(e.target.value)}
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
                  onChange={(e) => setToCity(e.target.value)}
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
                  onChange={(e) => setVehicleFilter(e.target.value)}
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
                  onChange={(e) => setWeightFilter(e.target.value)}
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
                  onChange={(e) => setMaterialFilter(e.target.value)}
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
                  onChange={(e) => setSortBy(e.target.value)}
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
                    <MobileSelect label="From" icon={<MapPin size={14} />} value={fromCity} onChange={setFromCity} options={CITIES} placeholder="Any City" />
                    <MobileSelect label="To" icon={<MapPin size={14} />} value={toCity} onChange={setToCity} options={CITIES} placeholder="Any City" />
                  </div>
                  <MobileSelect label="Vehicle" icon={<Truck size={14} />} value={vehicleFilter} onChange={setVehicleFilter} options={VEHICLE_TYPES} />
                  <MobileSelect label="Weight" icon={<Weight size={14} />} value={weightFilter} onChange={setWeightFilter} options={WEIGHT_CLASSES} />
                  <MobileSelect label="Material" icon={<SlidersHorizontal size={14} />} value={materialFilter} onChange={setMaterialFilter} options={MATERIAL_TYPES} />
                  <MobileSelect label="Sort By" icon={<Clock size={14} />} value={sortBy} onChange={setSortBy} options={SORT_OPTIONS.map((s) => s.label)} optionValues={SORT_OPTIONS.map((s) => s.value)} />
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
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Load Cards */}
            <div className="flex-1 min-w-0" style={{ maxWidth: '100%' }}>
              {visibleLoads.length === 0 ? (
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
                      <motion.div
                        key={load.id}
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
                              Requires: {load.weightClass === '1-5t' ? '1–5 ton' : load.weightClass === '5-15t' ? '5–15 ton' : load.weightClass === '15-30t' ? '15–30 ton' : '30+ ton'} {load.vehicleType}
                            </div>

                            {/* Mobile: show price + button */}
                            <div className="lg:hidden mt-4 flex items-center justify-between">
                              <span className="font-mono text-2xl font-normal" style={{ color: '#E85D24' }}>
                                ZMW {load.rate.toLocaleString()}
                              </span>
                              <button
                                className="px-5 py-2 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all active:scale-[0.98]"
                                style={{ backgroundColor: '#E85D24' }}
                              >
                                Accept
                              </button>
                            </div>
                          </div>

                          {/* Right: Meta + Price + Action (desktop) */}
                          <div className="hidden lg:flex flex-col items-end gap-3 text-right">
                            <div className="flex items-center gap-1.5 text-sm font-normal" style={{ color: '#1A2E1A', opacity: 0.6 }}>
                              <Calendar size={14} />
                              {load.pickupDate}
                            </div>
                            <span className="font-mono text-3xl font-normal" style={{ color: '#E85D24' }}>
                              ZMW {load.rate.toLocaleString()}
                            </span>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-sm font-medium cursor-pointer transition-opacity hover:opacity-70 flex items-center gap-1" style={{ color: '#E85D24' }}>
                                View Details <ArrowRight size={14} />
                              </span>
                              <button
                                className="px-5 py-2 text-sm font-medium uppercase tracking-[0.06em] text-white transition-all hover:opacity-90 active:scale-[0.98]"
                                style={{ backgroundColor: '#E85D24' }}
                              >
                                Accept Load
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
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
                    { route: 'Lusaka → Ndola', count: 6 },
                    { route: 'Lusaka → Chipata', count: 4 },
                    { route: 'Kitwe → Lusaka', count: 3 },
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

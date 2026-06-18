import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import type { Load, LoadInsert, LoadFilters, SortOption } from '@/types';

/* ── Fallback mock data (used when Supabase is unreachable) ── */

const FALLBACK_LOADS: Load[] = [
  { id: '1', origin: 'Lusaka', destination: 'Ndola', distance: 325, material: 'Cement', weight: 30, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 4500, pickup_date: 'Today, 14:00', posted_at: '2 hours ago', status: 'Open' },
  { id: '2', origin: 'Kitwe', destination: 'Lusaka', distance: 288, material: 'Building Materials', weight: 15, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 3800, pickup_date: 'Tomorrow, 08:00', posted_at: '4 hours ago', status: 'Open' },
  { id: '3', origin: 'Ndola', destination: 'Livingstone', distance: 580, material: 'General Freight', weight: 25, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 6200, pickup_date: '2 days', posted_at: '1 hour ago', status: 'Featured' },
  { id: '4', origin: 'Lusaka', destination: 'Chipata', distance: 564, material: 'Agriculture Supplies', weight: 10, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 5800, pickup_date: 'Today, 16:00', posted_at: '30 mins ago', status: 'Open' },
  { id: '5', origin: 'Solwezi', destination: 'Lusaka', distance: 650, material: 'Copper Ore', weight: 20, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 5500, pickup_date: 'Tomorrow', posted_at: '3 hours ago', status: 'Urgent' },
  { id: '6', origin: 'Kabwe', destination: 'Ndola', distance: 145, material: 'Hardware Goods', weight: 5, weight_class: '1-5t', vehicle_type: 'Dropside', rate: 1800, pickup_date: 'Today', posted_at: '5 hours ago', status: 'Open' },
  { id: '7', origin: 'Livingstone', destination: 'Lusaka', distance: 480, material: 'Maize', weight: 28, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 5400, pickup_date: '3 days', posted_at: '6 hours ago', status: 'Open' },
  { id: '8', origin: 'Chipata', destination: 'Lusaka', distance: 564, material: 'Fertilizer', weight: 12, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 4200, pickup_date: 'Tomorrow, 10:00', posted_at: '1 hour ago', status: 'Featured' },
  { id: '9', origin: 'Lusaka', destination: 'Solwezi', distance: 650, material: 'Copper Ore', weight: 30, weight_class: '30t+', vehicle_type: 'Flatbed', rate: 7800, pickup_date: 'Today, 12:00', posted_at: '15 mins ago', status: 'Urgent' },
  { id: '10', origin: 'Ndola', destination: 'Kitwe', distance: 63, material: 'Cement', weight: 8, weight_class: '5-15t', vehicle_type: 'Tipper', rate: 1200, pickup_date: 'Today, 18:00', posted_at: '45 mins ago', status: 'Open' },
  { id: '11', origin: 'Mansa', destination: 'Lusaka', distance: 420, material: 'Maize', weight: 18, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 4600, pickup_date: 'Tomorrow, 06:00', posted_at: '2 hours ago', status: 'Open' },
  { id: '12', origin: 'Lusaka', destination: 'Mongu', distance: 610, material: 'Building Materials', weight: 22, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 7100, pickup_date: '2 days', posted_at: '8 hours ago', status: 'Featured' },
  { id: '13', origin: 'Kasama', destination: 'Lusaka', distance: 850, material: 'Fertilizer', weight: 15, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 8200, pickup_date: 'This week', posted_at: '12 hours ago', status: 'Open' },
  { id: '14', origin: 'Lusaka', destination: 'Kabwe', distance: 140, material: 'Cement', weight: 6, weight_class: '5-15t', vehicle_type: 'Tipper', rate: 1500, pickup_date: 'Today, 11:00', posted_at: '20 mins ago', status: 'Open' },
  { id: '15', origin: 'Chingola', destination: 'Lusaka', distance: 320, material: 'Copper Ore', weight: 26, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 4900, pickup_date: 'Tomorrow, 14:00', posted_at: '3 hours ago', status: 'Urgent' },
  { id: '16', origin: 'Lusaka', destination: 'Kasama', distance: 850, material: 'General Freight', weight: 14, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 7500, pickup_date: '3 days', posted_at: '1 day ago', status: 'Open' },
  { id: '17', origin: 'Mufulira', destination: 'Ndola', distance: 165, material: 'Hardware Goods', weight: 4, weight_class: '1-5t', vehicle_type: 'Dropside', rate: 1400, pickup_date: 'Today, 15:00', posted_at: '1 hour ago', status: 'Open' },
  { id: '18', origin: 'Livingstone', destination: 'Solwezi', distance: 720, material: 'Maize', weight: 20, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 8500, pickup_date: 'This week', posted_at: '5 hours ago', status: 'Featured' },
  { id: '19', origin: 'Lusaka', destination: 'Mansa', distance: 420, material: 'Building Materials', weight: 16, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 4100, pickup_date: 'Tomorrow, 09:00', posted_at: '2 hours ago', status: 'Open' },
  { id: '20', origin: 'Chipata', destination: 'Ndola', distance: 610, material: 'Agriculture Supplies', weight: 11, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 5300, pickup_date: '2 days', posted_at: '4 hours ago', status: 'Open' },
  { id: '21', origin: 'Kabwe', destination: 'Livingstone', distance: 480, material: 'Cement', weight: 24, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 5600, pickup_date: 'Today, 13:00', posted_at: '10 mins ago', status: 'Urgent' },
  { id: '22', origin: 'Lusaka', destination: 'Chingola', distance: 320, material: 'Copper Ore', weight: 32, weight_class: '30t+', vehicle_type: 'Flatbed', rate: 5200, pickup_date: 'Tomorrow', posted_at: '1 hour ago', status: 'Open' },
  { id: '23', origin: 'Mongu', destination: 'Lusaka', distance: 610, material: 'Fertilizer', weight: 13, weight_class: '5-15t', vehicle_type: 'Box Truck', rate: 6800, pickup_date: '3 days', posted_at: '7 hours ago', status: 'Featured' },
  { id: '24', origin: 'Ndola', destination: 'Mansa', distance: 380, material: 'Maize', weight: 19, weight_class: '15-30t', vehicle_type: 'Flatbed', rate: 4400, pickup_date: 'This week', posted_at: '9 hours ago', status: 'Open' },
];

/* ── Distance map for calculating distances ── */

const DISTANCE_MAP: Record<string, Record<string, number>> = {
  Lusaka: { Ndola: 320, Kitwe: 360, Livingstone: 500, Kabwe: 140, Solwezi: 550, Chipata: 570, Kasama: 800, Mongu: 600, Chingola: 320, Mansa: 420, Mufulira: 380 },
  Ndola: { Lusaka: 320, Kitwe: 60, Livingstone: 820, Kabwe: 180, Solwezi: 380, Chipata: 690, Kasama: 600, Mongu: 850, Chingola: 50, Mansa: 380, Mufulira: 80 },
  Kitwe: { Lusaka: 360, Ndola: 60, Livingstone: 860, Kabwe: 220, Solwezi: 340, Chipata: 730, Kasama: 640, Mongu: 890, Chingola: 50, Mansa: 420, Mufulira: 40 },
  Livingstone: { Lusaka: 500, Ndola: 820, Kitwe: 860, Kabwe: 640, Solwezi: 1050, Chipata: 1070, Kasama: 1300, Mongu: 700, Chingola: 880, Mansa: 950, Mufulira: 840 },
  Kabwe: { Lusaka: 140, Ndola: 180, Kitwe: 220, Livingstone: 640, Solwezi: 490, Chipata: 710, Kasama: 860, Mongu: 540, Chingola: 240, Mansa: 620, Mufulira: 260 },
  Solwezi: { Lusaka: 550, Ndola: 380, Kitwe: 340, Livingstone: 1050, Kabwe: 490, Chipata: 920, Kasama: 740, Mongu: 620, Chingola: 360, Mansa: 520, Mufulira: 350 },
  Chipata: { Lusaka: 570, Ndola: 690, Kitwe: 730, Livingstone: 1070, Kabwe: 710, Solwezi: 920, Kasama: 500, Mongu: 1020, Chingola: 740, Mansa: 230, Mufulira: 750 },
  Kasama: { Lusaka: 800, Ndola: 600, Kitwe: 640, Livingstone: 1300, Kabwe: 860, Solwezi: 740, Chipata: 500, Mongu: 1200, Chingola: 650, Mansa: 460, Mufulira: 620 },
  Mongu: { Lusaka: 600, Ndola: 850, Kitwe: 890, Livingstone: 700, Kabwe: 540, Solwezi: 620, Chipata: 1020, Kasama: 1200, Chingola: 900, Mansa: 800, Mufulira: 880 },
  Chingola: { Lusaka: 320, Ndola: 50, Kitwe: 50, Livingstone: 880, Kabwe: 240, Solwezi: 360, Chipata: 740, Kasama: 650, Mongu: 900, Mansa: 430, Mufulira: 60 },
  Mansa: { Lusaka: 420, Ndola: 380, Kitwe: 420, Livingstone: 950, Kabwe: 620, Solwezi: 520, Chipata: 230, Kasama: 460, Mongu: 800, Chingola: 430, Mufulira: 440 },
  Mufulira: { Lusaka: 380, Ndola: 80, Kitwe: 40, Livingstone: 840, Kabwe: 260, Solwezi: 350, Chipata: 750, Kasama: 620, Mongu: 880, Chingola: 60, Mansa: 440 },
};

export function getDistance(origin: string, destination: string): number {
  return DISTANCE_MAP[origin]?.[destination] || DISTANCE_MAP[destination]?.[origin] || 400;
}

/* ── Hook Return Type ── */

interface UseLoadsReturn {
  loads: Load[];
  isLoading: boolean;
  error: string | null;
  filters: LoadFilters;
  setFilters: (filters: LoadFilters | ((prev: LoadFilters) => LoadFilters)) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  createLoad: (data: Omit<LoadInsert, 'rate' | 'distance' | 'status' | 'posted_at'>) => Promise<{ data: Load | null; error: string | null }>;
  refreshLoads: () => Promise<void>;
  stats: {
    totalLoads: number;
    totalHauliers: number;
    totalKmSaved: number;
    totalRevenue: number;
  };
  isStatsLoading: boolean;
}

export function useLoads(): UseLoadsReturn {
  const [loads, setLoads] = useState<Load[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFiltersState] = useState<LoadFilters>({});
  const [sortBy, setSortBy] = useState<SortOption>('rate_desc');
  const [useFallback, setUseFallback] = useState(false);
  const [stats, setStats] = useState({ totalLoads: 1200, totalHauliers: 450, totalKmSaved: 3200000, totalRevenue: 18000000 });
  const [isStatsLoading, setIsStatsLoading] = useState(false);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  /* ── Build Supabase query from filters ── */
  const buildQuery = useCallback(() => {
    let query = supabase.from('loads').select('*');

    if (filters.fromCity) {
      query = query.ilike('origin', `%${filters.fromCity}%`);
    }
    if (filters.toCity) {
      query = query.ilike('destination', `%${filters.toCity}%`);
    }
    if (filters.vehicleType && filters.vehicleType !== 'Any Vehicle') {
      query = query.eq('vehicle_type', filters.vehicleType);
    }
    if (filters.weightClass && filters.weightClass !== 'Any Weight') {
      query = query.eq('weight_class', filters.weightClass);
    }
    if (filters.material && filters.material !== 'Any Material') {
      query = query.eq('material', filters.material);
    }
    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    // Sorting
    switch (sortBy) {
      case 'rate_desc':
        query = query.order('rate', { ascending: false });
        break;
      case 'rate_asc':
        query = query.order('rate', { ascending: true });
        break;
      case 'distance_asc':
        query = query.order('distance', { ascending: true });
        break;
      case 'distance_desc':
        query = query.order('distance', { ascending: false });
        break;
      case 'posted_at_desc':
        query = query.order('posted_at', { ascending: false });
        break;
      default:
        query = query.order('rate', { ascending: false });
    }

    return query;
  }, [filters, sortBy]);

  /* ── Apply client-side filtering/sorting to fallback data ── */
  const getFallbackLoads = useCallback((): Load[] => {
    let result = [...FALLBACK_LOADS];

    if (filters.fromCity) {
      result = result.filter((l) => l.origin.toLowerCase().includes(filters.fromCity!.toLowerCase()));
    }
    if (filters.toCity) {
      result = result.filter((l) => l.destination.toLowerCase().includes(filters.toCity!.toLowerCase()));
    }
    if (filters.vehicleType && filters.vehicleType !== 'Any Vehicle') {
      result = result.filter((l) => l.vehicle_type === filters.vehicleType);
    }
    if (filters.weightClass && filters.weightClass !== 'Any Weight') {
      result = result.filter((l) => l.weight_class === filters.weightClass);
    }
    if (filters.material && filters.material !== 'Any Material') {
      result = result.filter((l) => l.material === filters.material);
    }

    switch (sortBy) {
      case 'rate_desc':
        result.sort((a, b) => b.rate - a.rate);
        break;
      case 'rate_asc':
        result.sort((a, b) => a.rate - b.rate);
        break;
      case 'distance_asc':
        result.sort((a, b) => a.distance - b.distance);
        break;
      case 'distance_desc':
        result.sort((a, b) => b.distance - a.distance);
        break;
      default:
        result.sort((a, b) => b.rate - a.rate);
    }

    return result;
  }, [filters, sortBy]);

  /* ── Fetch loads ── */
  const fetchLoads = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    if (useFallback) {
      setLoads(getFallbackLoads());
      setIsLoading(false);
      return;
    }

    try {
      const query = buildQuery();
      const { data, error: supaError } = await query;

      if (supaError) {
        // If table doesn't exist or network error, switch to fallback
        console.warn('Supabase fetch failed, using fallback data:', supaError.message);
        setUseFallback(true);
        setLoads(getFallbackLoads());
        setError('Using offline mode \u2014 connect Supabase for live data');
      } else if (data && data.length > 0) {
        setLoads(data as Load[]);
        setError(null);
      } else {
        // Table exists but no data \u2014 seed with fallback
        setLoads(getFallbackLoads());
      }
    } catch (err) {
      console.warn('Unexpected error, using fallback:', err);
      setUseFallback(true);
      setLoads(getFallbackLoads());
      setError('Using offline mode \u2014 connect Supabase for live data');
    } finally {
      setIsLoading(false);
    }
  }, [buildQuery, getFallbackLoads, useFallback]);

  /* ── Fetch stats ── */
  const fetchStats = useCallback(async () => {
    if (useFallback) return;
    setIsStatsLoading(true);
    try {
      const { count: loadsCount } = await supabase
        .from('loads')
        .select('*', { count: 'exact', head: true });

      const { count: hauliersCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'haulier');

      setStats({
        totalLoads: loadsCount ?? 1200,
        totalHauliers: hauliersCount ?? 450,
        totalKmSaved: (loadsCount ?? 1200) * 2667,
        totalRevenue: (loadsCount ?? 1200) * 15000,
      });
    } catch {
      // Keep default stats
    } finally {
      setIsStatsLoading(false);
    }
  }, [useFallback]);

  /* ── Initial fetch ── */
  useEffect(() => {
    fetchLoads();
    fetchStats();
  }, [fetchLoads, fetchStats]);

  /* ── Real-time subscription ── */
  useEffect(() => {
    if (useFallback) return;

    // Clean up previous channel
    if (channelRef.current) {
      channelRef.current.unsubscribe();
    }

    const channel = supabase
      .channel('loads_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'loads' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setLoads((prev) => [payload.new as Load, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setLoads((prev) =>
              prev.map((l) => (l.id === (payload.new as Load).id ? (payload.new as Load) : l))
            );
          } else if (payload.eventType === 'DELETE') {
            setLoads((prev) => prev.filter((l) => l.id !== (payload.old as { id: string }).id));
          }
        }
      )
      .subscribe();

    channelRef.current = channel;

    return () => {
      channel.unsubscribe();
    };
  }, [useFallback]);

  /* ── Wrapper for setFilters ── */
  const setFilters = useCallback((updater: LoadFilters | ((prev: LoadFilters) => LoadFilters)) => {
    setFiltersState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return next;
    });
  }, []);

  /* ── Refresh loads manually ── */
  const refreshLoads = useCallback(async () => {
    await fetchLoads();
  }, [fetchLoads]);

  /* ── Create a new load ── */
  const createLoad = useCallback(
    async (
      formData: Omit<LoadInsert, 'rate' | 'distance' | 'status' | 'posted_at'>
    ): Promise<{ data: Load | null; error: string | null }> => {
      try {
        const distance = getDistance(formData.origin, formData.destination);
        const ratePerTonKm = 2.5;
        const base = formData.weight * distance * ratePerTonKm;
        const rate = Math.round(base);

        const payload: LoadInsert = {
          ...formData,
          distance,
          rate,
          status: 'Open',
          posted_at: 'Just now',
        };

        if (useFallback) {
          // Simulate creation with fallback
          const newLoad: Load = {
            ...payload,
            id: `fallback-${Date.now()}`,
            distance,
            rate,
            status: 'Open',
            posted_at: 'Just now',
          };
          setLoads((prev) => [newLoad, ...prev]);
          return { data: newLoad, error: null };
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data, error: insertError } = await (supabase
          .from('loads') as any)
          .insert([payload])
          .select()
          .single();

        if (insertError) {
          // Fallback mode on insert failure
          const newLoad: Load = {
            ...payload,
            id: `local-${Date.now()}`,
            distance,
            rate,
            status: 'Open',
            posted_at: 'Just now',
          };
          setLoads((prev) => [newLoad, ...prev]);
          return { data: newLoad, error: 'Saved locally \u2014 Supabase sync unavailable' };
        }

        return { data: data as Load, error: null };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        return { data: null, error: msg };
      }
    },
    [useFallback]
  );

  /* ── Computed loads (apply fallback filtering in real-time) ── */
  const computedLoads = useMemo(() => {
    if (useFallback) {
      return getFallbackLoads();
    }
    return loads;
  }, [loads, useFallback, getFallbackLoads]);

  return {
    loads: computedLoads,
    isLoading,
    error,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    createLoad,
    refreshLoads,
    stats,
    isStatsLoading,
  };
}

export default useLoads;

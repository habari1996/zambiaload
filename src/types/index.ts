/* ------------------------------------------------------------------ */
/*  Database Schema Types                                              */
/* ------------------------------------------------------------------ */

export type LoadStatus = 'Open' | 'Urgent' | 'Featured';

export interface Load {
  id: string;
  origin: string;
  destination: string;
  distance: number;
  material: string;
  weight: number;
  weight_class: string;
  vehicle_type: string;
  rate: number;
  pickup_date: string;
  posted_at: string;
  status: LoadStatus;
  pickup_address?: string;
  delivery_address?: string;
  delivery_deadline?: string;
  quantity?: number;
  special_instructions?: string;
  special_requirements?: string[];
  loading_equipment?: string[];
  insurance_required?: boolean;
  created_by?: string;
}

export interface LoadInsert {
  origin: string;
  destination: string;
  distance?: number;
  material: string;
  weight: number;
  weight_class: string;
  vehicle_type: string;
  rate?: number;
  pickup_date: string;
  posted_at?: string;
  status?: LoadStatus;
  pickup_address?: string;
  delivery_address?: string;
  delivery_deadline?: string;
  quantity?: number;
  special_instructions?: string;
  special_requirements?: string[];
  loading_equipment?: string[];
  insurance_required?: boolean;
  created_by?: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  company_name?: string;
  role: 'cargo_owner' | 'haulier' | 'admin';
  verified: boolean;
  created_at: string;
  avatar_url?: string;
}

export type UserRole = 'cargo_owner' | 'haulier' | 'admin';

/* ------------------------------------------------------------------ */
/*  Database (for supabase-js generic)                                 */
/* ------------------------------------------------------------------ */

export interface Database {
  public: {
    Tables: {
      loads: {
        Row: Load;
        Insert: LoadInsert;
        Update: Partial<LoadInsert>;
      };
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

/* ------------------------------------------------------------------ */
/*  Frontend-specific types                                            */
/* ------------------------------------------------------------------ */

export interface LoadFilters {
  fromCity?: string;
  toCity?: string;
  vehicleType?: string;
  weightClass?: string;
  material?: string;
  status?: string;
}

export type SortOption = 'rate_desc' | 'rate_asc' | 'distance_asc' | 'distance_desc' | 'posted_at_desc';

export interface Stats {
  totalLoads: number;
  totalHauliers: number;
  totalKmSaved: number;
  totalRevenue: number;
}

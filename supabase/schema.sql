-- ========================================================================
-- ZambiaLoad (Zikuyamo) — Complete Supabase Database Schema
-- Run this in the Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ========================================================================

-- ------------------------------------------------------------------------
-- 1. ENUM TYPES
-- ------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE user_role AS ENUM ('cargo_owner', 'haulier', 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'load_status') THEN
    CREATE TYPE load_status AS ENUM ('open', 'bidding', 'assigned', 'in_transit', 'delivered', 'cancelled');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'bid_status') THEN
    CREATE TYPE bid_status AS ENUM ('pending', 'accepted', 'rejected');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'payment_status') THEN
    CREATE TYPE payment_status AS ENUM ('pending', 'escrow', 'released', 'disputed');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enquiry_status') THEN
    CREATE TYPE enquiry_status AS ENUM ('new', 'read', 'replied');
  END IF;
END $$;

-- ------------------------------------------------------------------------
-- 2. PROFILES TABLE (extends auth.users)
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL,
  phone         TEXT UNIQUE,
  full_name     TEXT,
  company_name  TEXT,
  role          user_role NOT NULL DEFAULT 'cargo_owner',
  location      TEXT,
  verified      BOOLEAN NOT NULL DEFAULT FALSE,
  avatar_url    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, created_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'cargo_owner'),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ------------------------------------------------------------------------
-- 3. LOADS TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS loads (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  origin                TEXT NOT NULL,
  destination           TEXT NOT NULL,
  origin_address        TEXT,
  destination_address   TEXT,
  material_type         TEXT NOT NULL,
  weight_tons           NUMERIC NOT NULL,
  vehicle_type          TEXT NOT NULL,
  weight_class          TEXT NOT NULL,
  num_pieces            INTEGER,
  special_requirements  TEXT[] DEFAULT '{}',
  special_instructions  TEXT,
  pickup_date           DATE NOT NULL,
  delivery_deadline     DATE,
  loading_equipment     TEXT[] DEFAULT '{}',
  insurance_required    BOOLEAN NOT NULL DEFAULT FALSE,
  rate_zmw              INTEGER NOT NULL,
  distance_km           INTEGER,
  status                load_status NOT NULL DEFAULT 'open',
  featured              BOOLEAN NOT NULL DEFAULT FALSE,
  urgent                BOOLEAN NOT NULL DEFAULT FALSE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ
);

-- ------------------------------------------------------------------------
-- 4. BIDS TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bids (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  load_id     UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
  haulier_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount      INTEGER NOT NULL,
  message     TEXT,
  status      bid_status NOT NULL DEFAULT 'pending',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-reject other bids when one is accepted
CREATE OR REPLACE FUNCTION public.handle_bid_accepted()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'accepted' THEN
    UPDATE loads SET status = 'assigned' WHERE id = NEW.load_id;
    UPDATE bids SET status = 'rejected' WHERE load_id = NEW.load_id AND id != NEW.id AND status = 'pending';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_bid_accepted ON bids;
CREATE TRIGGER on_bid_accepted
  AFTER UPDATE ON bids
  FOR EACH ROW WHEN (NEW.status = 'accepted' AND OLD.status != 'accepted')
  EXECUTE FUNCTION public.handle_bid_accepted();

-- ------------------------------------------------------------------------
-- 5. TRUCKS TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS trucks (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  haulier_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plate_number  TEXT UNIQUE NOT NULL,
  truck_type    TEXT NOT NULL,
  capacity_tons NUMERIC NOT NULL,
  documents     JSONB,
  active        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------
-- 6. PAYMENTS TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  load_id       UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
  payer_id      UUID NOT NULL REFERENCES profiles(id),
  payee_id      UUID NOT NULL REFERENCES profiles(id),
  amount        INTEGER NOT NULL,
  status        payment_status NOT NULL DEFAULT 'pending',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  released_at   TIMESTAMPTZ
);

-- ------------------------------------------------------------------------
-- 7. REVIEWS TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reviews (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  load_id       UUID NOT NULL REFERENCES loads(id) ON DELETE CASCADE,
  reviewer_id   UUID NOT NULL REFERENCES profiles(id),
  reviewee_id   UUID NOT NULL REFERENCES profiles(id),
  rating        INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment       TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(load_id, reviewer_id)
);

-- ------------------------------------------------------------------------
-- 8. CONTACT ENQUIRIES TABLE
-- ------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_enquiries (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  status      enquiry_status NOT NULL DEFAULT 'new',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS)
-- ------------------------------------------------------------------------

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE loads ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;
ALTER TABLE trucks ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

-- PROFILES policies
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON profiles;
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- LOADS policies
DROP POLICY IF EXISTS "Open loads are viewable by everyone" ON loads;
CREATE POLICY "Open loads are viewable by everyone" ON loads FOR SELECT USING (true);

DROP POLICY IF EXISTS "Authenticated users can create loads" ON loads;
CREATE POLICY "Authenticated users can create loads" ON loads FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own loads" ON loads;
CREATE POLICY "Users can update own loads" ON loads FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own loads" ON loads;
CREATE POLICY "Users can delete own loads" ON loads FOR DELETE USING (auth.uid() = user_id);

-- BIDS policies
DROP POLICY IF EXISTS "Bids on loads are viewable" ON bids;
CREATE POLICY "Bids on loads are viewable" ON bids FOR SELECT USING (true);

DROP POLICY IF EXISTS "Hauliers can create bids" ON bids;
CREATE POLICY "Hauliers can create bids" ON bids FOR INSERT WITH CHECK (auth.uid() = haulier_id);

DROP POLICY IF EXISTS "Load owners can update bids on their loads" ON bids;
CREATE POLICY "Load owners can update bids on their loads" ON bids FOR UPDATE USING (
  EXISTS (SELECT 1 FROM loads WHERE loads.id = bids.load_id AND loads.user_id = auth.uid())
);

-- TRUCKS policies
DROP POLICY IF EXISTS "Trucks are viewable by everyone" ON trucks;
CREATE POLICY "Trucks are viewable by everyone" ON trucks FOR SELECT USING (true);

DROP POLICY IF EXISTS "Hauliers can manage own trucks" ON trucks;
CREATE POLICY "Hauliers can manage own trucks" ON trucks FOR ALL USING (auth.uid() = haulier_id);

-- PAYMENTS policies
DROP POLICY IF EXISTS "Payments visible to payer or payee" ON payments;
CREATE POLICY "Payments visible to payer or payee" ON payments FOR SELECT USING (
  auth.uid() = payer_id OR auth.uid() = payee_id
);

-- REVIEWS policies
DROP POLICY IF EXISTS "Reviews are viewable by everyone" ON reviews;
CREATE POLICY "Reviews are viewable by everyone" ON reviews FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can create reviews" ON reviews;
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- CONTACT ENQUIRIES policies (admin only for reading)
DROP POLICY IF EXISTS "Anyone can submit enquiries" ON contact_enquiries;
CREATE POLICY "Anyone can submit enquiries" ON contact_enquiries FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Enquiries viewable by admins" ON contact_enquiries;
CREATE POLICY "Enquiries viewable by admins" ON contact_enquiries FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
);

-- ------------------------------------------------------------------------
-- 10. INDEXES
-- ------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_loads_status ON loads(status);
CREATE INDEX IF NOT EXISTS idx_loads_origin ON loads(origin);
CREATE INDEX IF NOT EXISTS idx_loads_destination ON loads(destination);
CREATE INDEX IF NOT EXISTS idx_loads_user_id ON loads(user_id);
CREATE INDEX IF NOT EXISTS idx_loads_created_at ON loads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bids_load_id ON bids(load_id);
CREATE INDEX IF NOT EXISTS idx_bids_haulier_id ON bids(hauler_id);
CREATE INDEX IF NOT EXISTS idx_trucks_haulier_id ON trucks(hauler_id);
CREATE INDEX IF NOT EXISTS idx_payments_load_id ON payments(load_id);
CREATE INDEX IF NOT EXISTS idx_reviews_load_id ON reviews(load_id);

-- ------------------------------------------------------------------------
-- 11. SEED DATA — 20 Realistic Zambian Loads
-- ------------------------------------------------------------------------

-- First create a seed user (you'll replace this with real users via auth)
-- The trigger will auto-create profiles when users sign up

INSERT INTO loads (user_id, origin, destination, material_type, weight_tons, vehicle_type, weight_class, rate_zmw, distance_km, status, featured, urgent, pickup_date, special_requirements, special_instructions)
VALUES
  -- Row 1-5: Lusaka-based loads
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Ndola', 'Cement', 30, 'Flatbed', '15-30t', 4500, 325, 'open', true, false, '2026-06-20', '{"tarpaulin"}', 'Deliver to warehouse by 5PM'),
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Kitwe', 'Copper Ore', 28, 'Tipper', '15-30t', 5200, 350, 'open', false, true, '2026-06-19', '{"heavy-duty"}', 'Mined material — handle with care'),
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Livingstone', 'Building Materials', 22, 'Flatbed', '15-30t', 6100, 480, 'open', true, false, '2026-06-21', '{}', 'Timber and steel rods'),
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Chipata', 'Maize', 15, 'Box Truck', '5-15t', 5800, 580, 'bidding', false, false, '2026-06-22', '{"food-grade"}', 'Agricultural produce — keep dry'),
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Solwezi', 'Fertilizer', 20, 'Flatbed', '15-30t', 7200, 610, 'open', false, false, '2026-06-23', '{"hazardous"}', 'UN-certified bags'),

  -- Row 6-10: Copperbelt loads
  ('00000000-0000-0000-0000-000000000001', 'Ndola', 'Lusaka', 'Cement', 30, 'Flatbed', '15-30t', 4200, 325, 'open', false, false, '2026-06-20', '{}', '50kg bagged cement'),
  ('00000000-0000-0000-0000-000000000001', 'Kitwe', 'Lusaka', 'Copper Ore', 32, 'Tipper', '30t+', 5500, 350, 'open', true, true, '2026-06-19', '{"heavy-duty"}', 'Raw copper concentrate'),
  ('00000000-0000-0000-0000-000000000001', 'Ndola', 'Mansa', 'Hardware Goods', 8, 'Dropside', '5-15t', 3800, 420, 'bidding', false, false, '2026-06-24', '{}', 'Assorted hardware — boxed'),
  ('00000000-0000-0000-0000-000000000001', 'Chingola', 'Lusaka', 'Copper Cathode', 25, 'Flatbed', '15-30t', 4900, 400, 'open', false, false, '2026-06-21', '{}', 'Refined copper sheets'),
  ('00000000-0000-0000-0000-000000000001', 'Mufulira', 'Ndola', 'Maize', 18, 'Box Truck', '5-15t', 3200, 180, 'open', false, false, '2026-06-22', '{"food-grade"}', 'White maize for milling'),

  -- Row 11-15: Southern & Western routes
  ('00000000-0000-0000-0000-000000000001', 'Livingstone', 'Lusaka', 'Tourism Supplies', 5, 'Box Truck', '1-5t', 4500, 480, 'open', false, false, '2026-06-20', '{}', 'Hotel supplies and linens'),
  ('00000000-0000-0000-0000-000000000001', 'Mongu', 'Lusaka', 'Rice', 20, 'Flatbed', '15-30t', 6800, 610, 'open', false, true, '2026-06-19', '{"food-grade"}', 'Rice from Western Province'),
  ('00000000-0000-0000-0000-000000000001', 'Kasama', 'Lusaka', 'Beans', 15, 'Box Truck', '5-15t', 8200, 850, 'bidding', true, false, '2026-06-25', '{"food-grade"}', 'Northern Province beans'),
  ('00000000-0000-0000-0000-000000000001', 'Kabwe', 'Lusaka', 'Limestone', 30, 'Tipper', '15-30t', 2800, 145, 'open', false, false, '2026-06-21', '{"dusty"}', 'From quarries near Kabwe'),
  ('00000000-0000-0000-0000-000000000001', 'Mazabuka', 'Lusaka', 'Sugar', 25, 'Box Truck', '15-30t', 3100, 135, 'open', false, false, '2026-06-22', '{"food-grade"}', 'Nakambala Sugar Estate'),

  -- Row 16-20: Mixed routes
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Kasama', 'Diesel Fuel', 24, 'Tanker', '15-30t', 9500, 850, 'open', true, true, '2026-06-18', '{"hazardous","temperature-controlled"}', 'Petroleum product — all safety certs required'),
  ('00000000-0000-0000-0000-000000000001', 'Solwezi', 'Lusaka', 'Copper Ore', 35, 'Tipper', '30t+', 6800, 610, 'bidding', false, false, '2026-06-23', '{"heavy-duty"}', 'Kansanshi Mine concentrate'),
  ('00000000-0000-0000-0000-000000000001', 'Chipata', 'Lusaka', 'Soya Beans', 18, 'Box Truck', '5-15t', 5600, 580, 'open', false, false, '2026-06-24', '{"food-grade"}', 'Eastern Province soya'),
  ('00000000-0000-0000-0000-000000000001', 'Lusaka', 'Mongu', 'Construction Steel', 22, 'Flatbed', '15-30t', 7100, 610, 'open', false, true, '2026-06-19', '{}', 'Rebar and steel beams'),
  ('00000000-0000-0000-0000-000000000001', 'Petauke', 'Chipata', 'Groundnuts', 10, 'Dropside', '5-15t', 2200, 180, 'open', false, false, '2026-06-25', '{"food-grade"}', 'Bagged groundnuts')

ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------------------
-- 12. REALTIME ENABLEMENT
-- ------------------------------------------------------------------------
BEGIN;
  DROP PUBLICATION IF EXISTS supabase_realtime;
  CREATE PUBLICATION supabase_realtime;
COMMIT;

ALTER PUBLICATION supabase_realtime ADD TABLE loads;
ALTER PUBLICATION supabase_realtime ADD TABLE bids;

-- ------------------------------------------------------------------------
-- DONE! Your ZambiaLoad database is ready.
-- Next: Get your Supabase credentials and configure the frontend.
-- ========================================================================

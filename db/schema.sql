-- FIR Case History Database Schema
-- Based on the product specification

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- User roles enum
CREATE TYPE user_role AS ENUM ('citizen', 'officer', 'prosecutor', 'admin');

-- Case status enum
CREATE TYPE case_status AS ENUM ('pre_trial', 'trial', 'disposed');

-- FIR status enum
CREATE TYPE fir_status AS ENUM ('registered', 'under_investigation', 'closed');

-- Create tables
CREATE TABLE station (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  code TEXT,
  district TEXT,
  state TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE app_user (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  role user_role NOT NULL,
  station_id UUID REFERENCES station(id),
  password_hash TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE fir (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fir_number TEXT NOT NULL,
  year INTEGER NOT NULL,
  station_id UUID REFERENCES station(id) NOT NULL,
  created_by UUID REFERENCES app_user(id),
  citizen_id UUID REFERENCES app_user(id),
  summary TEXT,
  status fir_status DEFAULT 'registered',
  sections JSONB DEFAULT '[]'::jsonb,
  filed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE case_table (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fir_id UUID REFERENCES fir(id) UNIQUE,
  court_name TEXT,
  case_number TEXT,
  status case_status,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE case_event (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_id UUID REFERENCES case_table(id),
  fir_id UUID REFERENCES fir(id),
  type TEXT NOT NULL,
  actor_user_id UUID REFERENCES app_user(id),
  occurred_at TIMESTAMPTZ NOT NULL,
  notes TEXT,
  meta JSONB DEFAULT '{}'::jsonb,
  event_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE evidence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  case_id UUID REFERENCES case_table(id),
  kind TEXT,
  file_url TEXT,
  filename TEXT,
  content_type TEXT,
  size_bytes INTEGER,
  checksum_sha256 TEXT,
  added_by UUID REFERENCES app_user(id),
  collected_at TIMESTAMPTZ,
  chain JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE party (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fir_id UUID REFERENCES fir(id),
  case_id UUID REFERENCES case_table(id),
  role TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT,
  address TEXT,
  ids JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assignment (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES app_user(id),
  case_id UUID REFERENCES case_table(id),
  role TEXT,
  assigned_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_fir_number_year ON fir(fir_number, year);
CREATE INDEX idx_fir_station_id ON fir(station_id);
CREATE INDEX idx_fir_status ON fir(status);
CREATE INDEX idx_case_fir_id ON case_table(fir_id);
CREATE INDEX idx_case_event_case_id ON case_event(case_id);
CREATE INDEX idx_case_event_occurred_at ON case_event(occurred_at DESC);
CREATE INDEX idx_evidence_case_id ON evidence(case_id);
CREATE INDEX idx_party_fir_id ON party(fir_id);
CREATE INDEX idx_assignment_user_id ON assignment(user_id);
CREATE INDEX idx_assignment_case_id ON assignment(case_id);

-- GIN indexes for JSONB fields
CREATE INDEX idx_fir_sections ON fir USING GIN(sections);
CREATE INDEX idx_case_event_meta ON case_event USING GIN(meta);
CREATE INDEX idx_party_ids ON party USING GIN(ids);

-- Enable Row Level Security
ALTER TABLE app_user ENABLE ROW LEVEL SECURITY;
ALTER TABLE station ENABLE ROW LEVEL SECURITY;
ALTER TABLE fir ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_table ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_event ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE party ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment ENABLE ROW LEVEL SECURITY;

-- Helper functions for RLS
CREATE OR REPLACE FUNCTION is_admin() RETURNS BOOLEAN
LANGUAGE SQL STABLE AS $$
  SELECT EXISTS(
    SELECT 1 FROM app_user
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION is_officer_or_prosecutor() RETURNS BOOLEAN
LANGUAGE SQL STABLE AS $$
  SELECT EXISTS(
    SELECT 1 FROM app_user
    WHERE id = auth.uid() AND role IN ('officer', 'prosecutor')
  );
$$;

CREATE OR REPLACE FUNCTION get_user_station() RETURNS UUID
LANGUAGE SQL STABLE AS $$
  SELECT station_id FROM app_user WHERE id = auth.uid();
$$;

-- RLS Policies

-- app_user policies
CREATE POLICY user_self_select ON app_user FOR SELECT
  USING (id = auth.uid() OR is_admin());

CREATE POLICY user_admin_insert ON app_user FOR INSERT
  WITH CHECK (is_admin());

CREATE POLICY user_admin_update ON app_user FOR UPDATE
  USING (is_admin());

-- station policies
CREATE POLICY station_read ON station FOR SELECT
  USING (is_officer_or_prosecutor() OR is_admin());

CREATE POLICY station_admin_write ON station FOR ALL
  USING (is_admin());

-- fir policies
CREATE POLICY fir_citizen_read ON fir FOR SELECT
  USING (citizen_id = auth.uid());

CREATE POLICY fir_officer_read ON fir FOR SELECT
  USING (is_officer_or_prosecutor() AND station_id = get_user_station());

CREATE POLICY fir_admin_read ON fir FOR SELECT
  USING (is_admin());

CREATE POLICY fir_officer_insert ON fir FOR INSERT
  WITH CHECK (is_officer_or_prosecutor() AND station_id = get_user_station());

CREATE POLICY fir_officer_update ON fir FOR UPDATE
  USING (is_officer_or_prosecutor() AND station_id = get_user_station());

-- case policies
CREATE POLICY case_read ON case_table FOR SELECT
  USING (
    EXISTS(SELECT 1 FROM fir f WHERE f.id = case_table.fir_id AND (
      f.citizen_id = auth.uid() OR
      (is_officer_or_prosecutor() AND f.station_id = get_user_station()) OR
      is_admin()
    ))
  );

CREATE POLICY case_write ON case_table FOR ALL
  USING (is_officer_or_prosecutor() OR is_admin());

-- case_event policies
CREATE POLICY case_event_read ON case_event FOR SELECT
  USING (
    EXISTS(SELECT 1 FROM case_table c WHERE c.id = case_event.case_id) AND (
      EXISTS(SELECT 1 FROM fir f WHERE f.id = case_event.fir_id AND f.citizen_id = auth.uid()) OR
      is_officer_or_prosecutor() OR
      is_admin()
    )
  );

CREATE POLICY case_event_write ON case_event FOR INSERT
  WITH CHECK (is_officer_or_prosecutor() OR is_admin());

-- evidence policies
CREATE POLICY evidence_read ON evidence FOR SELECT
  USING (is_officer_or_prosecutor() OR is_admin());

CREATE POLICY evidence_write ON evidence FOR ALL
  WITH CHECK (is_officer_or_prosecutor() OR is_admin());

-- party policies
CREATE POLICY party_read ON party FOR SELECT
  USING (
    EXISTS(SELECT 1 FROM fir f WHERE f.id = party.fir_id AND (
      f.citizen_id = auth.uid() OR
      (is_officer_or_prosecutor() AND f.station_id = get_user_station()) OR
      is_admin()
    ))
  );

CREATE POLICY party_write ON party FOR ALL
  WITH CHECK (is_officer_or_prosecutor() OR is_admin());

-- assignment policies
CREATE POLICY assignment_read ON assignment FOR SELECT
  USING (
    user_id = auth.uid() OR
    is_officer_or_prosecutor() OR
    is_admin()
  );

CREATE POLICY assignment_write ON assignment FOR ALL
  WITH CHECK (is_officer_or_prosecutor() OR is_admin());

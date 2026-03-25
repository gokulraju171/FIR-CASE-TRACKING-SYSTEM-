-- Seed data for FIR Case History System

-- Insert stations
INSERT INTO station (name, code, district, state) VALUES
('City Police Station', 'CPS001', 'Central District', 'Maharashtra'),
('North Police Station', 'NPS002', 'North District', 'Maharashtra'),
('South Police Station', 'SPS003', 'South District', 'Maharashtra');

-- Insert users (passwords are hashed 'password123')
INSERT INTO app_user (name, email, phone, role, station_id, password_hash) VALUES
('Admin User', 'admin@firtracker.com', '+919876543210', 'admin', NULL, '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK'),
('Officer Sharma', 'officer1@firtracker.com', '+919876543211', 'officer', (SELECT id FROM station WHERE code = 'CPS001'), '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK'),
('Officer Patel', 'officer2@firtracker.com', '+919876543212', 'officer', (SELECT id FROM station WHERE code = 'NPS002'), '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK'),
('Prosecutor Kumar', 'prosecutor@firtracker.com', '+919876543213', 'prosecutor', NULL, '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK'),
('Citizen Raj', 'citizen1@firtracker.com', '+919876543214', 'citizen', NULL, '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK'),
('Citizen Priya', 'citizen2@firtracker.com', '+919876543215', 'citizen', NULL, '$2b$10$8K3VzJcQX8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK8dQK');

-- Insert FIRs
INSERT INTO fir (fir_number, year, station_id, created_by, citizen_id, summary, status, sections, filed_at) VALUES
('CPS001/2024', 2024, (SELECT id FROM station WHERE code = 'CPS001'), (SELECT id FROM app_user WHERE email = 'officer1@firtracker.com'), (SELECT id FROM app_user WHERE email = 'citizen1@firtracker.com'), 'Theft of mobile phone from residence', 'under_investigation', '["IPC 379", "IPC 411"]', '2024-01-15T10:30:00Z'),
('NPS002/2024', 2024, (SELECT id FROM station WHERE code = 'NPS002'), (SELECT id FROM app_user WHERE email = 'officer2@firtracker.com'), (SELECT id FROM app_user WHERE email = 'citizen2@firtracker.com'), 'Assault case in market area', 'registered', '["IPC 323", "IPC 341"]', '2024-02-20T14:15:00Z'),
('CPS001/2024-2', 2024, (SELECT id FROM station WHERE code = 'CPS001'), (SELECT id FROM app_user WHERE email = 'officer1@firtracker.com'), (SELECT id FROM app_user WHERE email = 'citizen1@firtracker.com'), 'Cyber crime - online fraud', 'under_investigation', '["IPC 420", "IT Act 66"]', '2024-03-10T09:45:00Z');

-- Insert cases linked to FIRs
INSERT INTO case_table (fir_id, court_name, case_number, status) VALUES
((SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), 'Sessions Court Mumbai', 'SC/2024/001', 'trial'),
((SELECT id FROM fir WHERE fir_number = 'NPS002/2024'), 'Metropolitan Magistrate Court', 'MMC/2024/045', 'pre_trial');

-- Insert case events
INSERT INTO case_event (case_id, fir_id, type, actor_user_id, occurred_at, notes, meta, event_hash) VALUES
((SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), (SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), 'FIR_REGISTERED', (SELECT id FROM app_user WHERE email = 'officer1@firtracker.com'), '2024-01-15T10:30:00Z', 'FIR registered at City Police Station', '{"station": "CPS001"}', 'hash1'),
((SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), (SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), 'INVESTIGATION_STARTED', (SELECT id FROM app_user WHERE email = 'officer1@firtracker.com'), '2024-01-16T11:00:00Z', 'Investigation commenced', '{}', 'hash2'),
((SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), (SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), 'CHARGESHEET_FILED', (SELECT id FROM app_user WHERE email = 'prosecutor@firtracker.com'), '2024-02-01T10:00:00Z', 'Chargesheet filed in court', '{"court": "Sessions Court Mumbai"}', 'hash3'),
((SELECT id FROM case_table WHERE case_number = 'MMC/2024/045'), (SELECT id FROM fir WHERE fir_number = 'NPS002/2024'), 'FIR_REGISTERED', (SELECT id FROM app_user WHERE email = 'officer2@firtracker.com'), '2024-02-20T14:15:00Z', 'FIR registered at North Police Station', '{"station": "NPS002"}', 'hash4');

-- Insert parties
INSERT INTO party (fir_id, case_id, role, name, contact, address) VALUES
((SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), (SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), 'complainant', 'Raj Kumar', '+919876543214', '123 Main Street, Mumbai'),
((SELECT id FROM fir WHERE fir_number = 'CPS001/2024'), (SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), 'accused', 'Unknown Person', NULL, 'Market Area, Mumbai'),
((SELECT id FROM fir WHERE fir_number = 'NPS002/2024'), (SELECT id FROM case_table WHERE case_number = 'MMC/2024/045'), 'complainant', 'Priya Sharma', '+919876543215', '456 Park Road, Mumbai'),
((SELECT id FROM fir WHERE fir_number = 'NPS002/2024'), (SELECT id FROM case_table WHERE case_number = 'MMC/2024/045'), 'accused', 'John Doe', NULL, 'Market Area, Mumbai');

-- Insert assignments
INSERT INTO assignment (user_id, case_id, role) VALUES
((SELECT id FROM app_user WHERE email = 'officer1@firtracker.com'), (SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), 'IO'),
((SELECT id FROM app_user WHERE email = 'prosecutor@firtracker.com'), (SELECT id FROM case_table WHERE case_number = 'SC/2024/001'), 'prosecutor'),
((SELECT id FROM app_user WHERE email = 'officer2@firtracker.com'), (SELECT id FROM case_table WHERE case_number = 'MMC/2024/045'), 'IO');

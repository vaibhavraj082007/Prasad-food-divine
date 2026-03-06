-- Run this SQL in your Supabase SQL Editor to create the leads table

CREATE TABLE leads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  event_type TEXT NOT NULL,
  date DATE,
  guest_count INTEGER,
  budget INTEGER,
  status TEXT DEFAULT 'New Inquiry' CHECK (status IN ('New Inquiry', 'Property Visit', 'Food Tasting', 'Advance Paid', 'Converted')),
  ai_score TEXT DEFAULT 'Medium' CHECK (ai_score IN ('🔥 Hot', '🌤️ Warm', '❄️ Cold', 'High Intention', 'Medium', 'Low')),
  follow_up_date DATE,
  branch TEXT DEFAULT 'Kalyan',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert some dummy data for initial testing
INSERT INTO leads (name, phone, event_type, date, guest_count, budget, status, ai_score, branch) VALUES
('Rohan Kapoor', '+91 98765 11111', 'Wedding', '2026-05-15', 500, 1500000, 'New Inquiry', '🔥 Hot', 'Kalyan'),
('Priya Singh', '+91 98765 22222', 'Birthday', '2026-03-10', 50, 50000, 'Property Visit', '🌤️ Warm', 'Thane'),
('Amit Verma', '+91 98765 33333', 'Corporate Event', '2026-04-20', 200, 300000, 'Food Tasting', '🔥 Hot', 'Kalyan'),
('Neha Sharma', '+91 98765 44444', 'Anniversary', '2026-03-25', 100, 100000, 'Advance Paid', '🔥 Hot', 'Thane'),
('Vikas Patel', '+91 98765 55555', 'Wedding', '2026-11-20', 400, 1200000, 'Converted', '🔥 Hot', 'Kalyan');

-- Enable Row Level Security (RLS) but allow anonymous access for this demo/hackathon context
-- In a real production app, you would configure strict RLS policies based on auth.uid()
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE TABLE bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  lead_id UUID REFERENCES leads(id),
  event_name TEXT,
  event_date DATE NOT NULL,
  hall_name TEXT NOT NULL CHECK (hall_name IN ('Hall A', 'Hall B', 'Lawn')),
  time_slot TEXT NOT NULL CHECK (time_slot IN ('Morning', 'Evening', 'Full Day')),
  advance_amount INTEGER DEFAULT 0,
  guest_count INTEGER,
  status TEXT DEFAULT 'Confirmed',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for conflict checking performance
CREATE INDEX idx_booking_conflict ON bookings (event_date, hall_name, time_slot);

CREATE TABLE event_planning (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE UNIQUE,
  menu_package TEXT,
  menu_details JSONB DEFAULT '{"starters": [], "main_course": [], "desserts": []}'::jsonb,
  per_plate_cost INTEGER DEFAULT 0,
  addon_services JSONB DEFAULT '[]'::jsonb,
  execution_checklist JSONB DEFAULT '[
    {"item": "Hall Decoration Complete", "completed": false},
    {"item": "Catering Ready", "completed": false},
    {"item": "Guest Welcome Active", "completed": false}
  ]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: RLS for event_planning
ALTER TABLE event_planning ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous read access" ON event_planning FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert access" ON event_planning FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update access" ON event_planning FOR UPDATE USING (true);

CREATE TABLE payments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  payment_mode TEXT CHECK (payment_mode IN ('UPI', 'Cash', 'Card')),
  payment_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Optional: RLS for payments
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous read access" ON payments FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert access" ON payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update access" ON payments FOR UPDATE USING (true);



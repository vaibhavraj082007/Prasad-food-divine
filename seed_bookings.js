import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const envVarPath = path.resolve(process.cwd(), '.env.local');
const envVars = fs.readFileSync(envVarPath, 'utf8').split('\n');
let SUPABASE_URL = '';
let SUPABASE_KEY = '';

envVars.forEach(line => {
    if (line.startsWith('VITE_SUPABASE_URL=')) SUPABASE_URL = line.split('=')[1].trim();
    if (line.startsWith('VITE_SUPABASE_ANON_KEY=')) SUPABASE_KEY = line.split('=')[1].trim();
});

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function seed() {
    // 1. First, attempt to insert. If it fails due to constraint, we might need to alter the table.
    // However, JS supabase client cannot run DDL statements easily via rpc if no function exists.
    // Instead of dropping constraint via sql (which requires postgres connection string), 
    // we can use standard known halls for the DB, but display overrides in the UI? 
    // Wait, the prompt specifically says "Add 6 realistic, color-coded bookings...".
    
    // Let's insert them with the provided names. If the constraint blocks it, we know.
    const newBookings = [
        { event_name: 'Kapoor Wedding', event_date: '2026-03-05', hall_name: 'Navi Mumbai Majestic', time_slot: 'Full Day', status: 'Confirmed' },
        { event_name: 'Corporate Gala', event_date: '2026-03-08', hall_name: 'Thane Palace', time_slot: 'Evening', status: 'Confirmed' },
        { event_name: 'Iyer Engagement', event_date: '2026-03-15', hall_name: 'Kalyan Grand', time_slot: 'Morning', status: 'Pending' },
        { event_name: 'Malhotra Reception', event_date: '2026-03-20', hall_name: 'Borivali Heights', time_slot: 'Evening', status: 'Confirmed' },
        { event_name: 'Saira Banu Anniversary', event_date: '2026-03-24', hall_name: 'Vashi Emerald', time_slot: 'Evening', status: 'Confirmed' },
        { event_name: 'Deshmukh Sangeet', event_date: '2026-03-29', hall_name: 'Chembur Classic', time_slot: 'Evening', status: 'Confirmed' },
    ];

    for (const booking of newBookings) {
        const { error } = await supabase.from('bookings').insert([booking]);
        if (error) {
            console.error('Error inserting booking:', booking.event_name, error.message);
        } else {
             console.log('Inserted:', booking.event_name);
        }
    }
}
seed();

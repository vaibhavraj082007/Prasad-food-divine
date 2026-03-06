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
    const newLeads = [
        { name: 'Ananya Iyer', date: '2026-06-12', guest_count: 350, budget: 850000, status: 'New Inquiry', phone: '+91 98765 10001', event_type: 'Wedding', branch: 'Thane' },
        { name: 'Vikram Malhotra', date: '2026-05-18', guest_count: 800, budget: 1800000, status: 'Property Visit', phone: '+91 98765 10002', event_type: 'Corporate Event', branch: 'Kalyan' },
        { name: 'Saira Banu', date: '2026-04-22', guest_count: 150, budget: 420000, status: 'Food Tasting', phone: '+91 98765 10003', event_type: 'Birthday', branch: 'Kalyan' },
        { name: 'Rajesh Khanna', date: '2026-04-05', guest_count: 500, budget: 1250000, status: 'Advance Paid', phone: '+91 98765 10004', event_type: 'Anniversary', branch: 'Thane' },
        { name: 'Meera Deshmukh', date: '2026-05-30', guest_count: 250, budget: 600000, status: 'Food Tasting', phone: '+91 98765 10005', event_type: 'Wedding', branch: 'Thane' }
    ];

    for (const lead of newLeads) {
        const { error } = await supabase.from('leads').insert([lead]);
        if (error) {
            console.error('Error inserting lead:', lead.name, error);
        } else {
            console.log('Inserted:', lead.name);
        }
    }
}
seed();

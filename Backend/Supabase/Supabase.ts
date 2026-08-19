// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || 'your_anon_key_here';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || process.env.VITE_SUPABASE_SERVICE_KEY || 'your_service_key_here';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Save feedback from users
export const saveFeedback = async (feedback: string) => {
    try {
        const { data, error } = await supabaseAdmin
            .from('feedback')
            .insert([{ message: feedback, created_at: new Date().toISOString() }]);
        if (error) {
            console.error('Error saving feedback:', error);
            return null;
        }
        return data;
    } catch (e) {
        console.error('Supabase saveFeedback error:', e);
        return null;
    }
};
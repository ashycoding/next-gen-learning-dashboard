import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = !!supabaseUrl && !!supabaseAnonKey;

// Mock data fallback for immediate UI development and premium demonstration
export const mockData = {
  courses: [
    { id: 1, title: 'Advanced Algorithms', code: 'CS401', progress: 75, grade: 'A', instructor: 'Dr. Sharma' },
    { id: 2, title: 'Modern Web Architecture', code: 'CS302', progress: 92, grade: 'A+', instructor: 'Prof. Patel' },
    { id: 3, title: 'Machine Learning', code: 'CS450', progress: 45, grade: 'B+', instructor: 'Dr. Gupta' },
    { id: 4, title: 'Distributed Systems', code: 'CS410', progress: 85, grade: 'A-', instructor: 'Prof. Iyer' },
  ],
  stats: {
    gpa: 3.85,
    total_credits: 104,
    upcoming_deadlines: 3,
    active_courses: 4
  },
  deadlines: [
    { id: 1, task: 'Final Project Proposal', course: 'CS302', date: '2026-05-28' },
    { id: 2, task: 'Midterm Exam', course: 'CS410', date: '2026-05-30' },
    { id: 3, task: 'Algorithm Analysis', course: 'CS401', date: '2026-06-01' },
  ]
};

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

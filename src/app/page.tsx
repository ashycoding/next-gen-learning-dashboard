import { DashboardClient } from "@/components/DashboardClient";
import { supabase, mockData } from "@/lib/supabase";

export const revalidate = 0; // Ensure fresh data on load for the dashboard

export default async function DashboardPage() {
  let courses = mockData.courses;
  let deadlines = mockData.deadlines;
  let stats = mockData.stats;

  if (supabase) {
    try {
      const [coursesRes, deadlinesRes, statsRes] = await Promise.all([
        supabase.from('courses').select('*'),
        supabase.from('deadlines').select('*'),
        supabase.from('student_stats').select('*').limit(1)
      ]);

      if (coursesRes.data && coursesRes.data.length > 0) courses = coursesRes.data;
      if (deadlinesRes.data && deadlinesRes.data.length > 0) deadlines = deadlinesRes.data;
      if (statsRes.data && statsRes.data.length > 0) stats = statsRes.data[0];
    } catch (e) {
      console.error("Error fetching from Supabase, falling back to mock data:", e);
    }
  }

  return <DashboardClient courses={courses} deadlines={deadlines} stats={stats} />;
}

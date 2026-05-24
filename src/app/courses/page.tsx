import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { supabase, mockData } from "@/lib/supabase";

export const revalidate = 0;

export default async function CoursesPage() {
  let courses = mockData.courses;

  if (supabase) {
    try {
      const { data } = await supabase.from('courses').select('*');
      if (data && data.length > 0) courses = data;
    } catch (e) {
      console.error("Error fetching courses", e);
    }
  }

  return (
    <div className="flex-1 p-8 pt-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">My Courses</h1>
          <p className="text-muted-foreground mt-2">Manage and view your enrolled courses for the semester.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="flex flex-col group hover:border-primary/50 transition-all bg-black/20">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-secondary rounded-full">{course.code}</span>
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <CardDescription>Instructor: {course.instructor}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Current Grade</span>
                  <span className="font-bold text-primary">{course.grade}</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{course.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full bg-gradient-to-r from-primary to-purple-500 transition-all" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

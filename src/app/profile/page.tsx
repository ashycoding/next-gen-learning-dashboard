import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, GraduationCap, MapPin } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="flex-1 p-8 pt-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Student Profile</h1>
          <p className="text-muted-foreground mt-2">View and manage your personal information.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1 border-primary/20 bg-gradient-to-b from-card/50 to-primary/5">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-purple-500 shadow-xl border-4 border-background flex items-center justify-center">
                <span className="text-4xl font-bold text-white">RV</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Rahul Verma</h2>
                <p className="text-primary text-sm font-medium">Computer Science, B.S.</p>
              </div>
              <div className="w-full flex flex-col space-y-2 text-sm text-muted-foreground mt-4 border-t border-border/50 pt-4">
                <div className="flex items-center"><Mail className="w-4 h-4 mr-2" /> rahul@lumina.edu</div>
                <div className="flex items-center"><GraduationCap className="w-4 h-4 mr-2" /> Class of 2027</div>
                <div className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> New Delhi, India</div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Academic Summary</CardTitle>
              <CardDescription>Your current standing and achievements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-black/20 border border-border/50">
                  <p className="text-sm text-muted-foreground mb-1">Major GPA</p>
                  <p className="text-2xl font-bold">3.92</p>
                </div>
                <div className="p-4 rounded-lg bg-black/20 border border-border/50">
                  <p className="text-sm text-muted-foreground mb-1">Academic Standing</p>
                  <p className="text-2xl font-bold text-green-400">Excellent</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3">Recent Achievements</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5 mr-3" />
                    <div>
                      <p className="font-medium text-sm">Dean's List</p>
                      <p className="text-xs text-muted-foreground">Fall Semester 2025</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 mr-3" />
                    <div>
                      <p className="font-medium text-sm">Hackathon Winner</p>
                      <p className="text-xs text-muted-foreground">Lumina TechFest 2026</p>
                    </div>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

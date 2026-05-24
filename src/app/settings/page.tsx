import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Lock, Eye, Monitor } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex-1 p-8 pt-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-1">
            <Button variant="secondary" className="w-full justify-start"><Monitor className="mr-2 h-4 w-4" /> Preferences</Button>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground"><Bell className="mr-2 h-4 w-4" /> Notifications</Button>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground"><Lock className="mr-2 h-4 w-4" /> Security</Button>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground"><Eye className="mr-2 h-4 w-4" /> Privacy</Button>
          </div>

          <div className="md:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize how Lumina looks on your device.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border/50 rounded-lg bg-black/20">
                  <div>
                    <p className="font-medium">Premium Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Currently locked to premium dark theme.</p>
                  </div>
                  <Button disabled>Active</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>Choose what updates you want to receive.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Course Announcements</p>
                    <p className="text-sm text-muted-foreground">Updates from your instructors.</p>
                  </div>
                  <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Upcoming Deadlines</p>
                    <p className="text-sm text-muted-foreground">Reminders for assignments due soon.</p>
                  </div>
                  <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

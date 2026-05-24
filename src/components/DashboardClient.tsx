"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Calendar, TrendingUp, Clock } from "lucide-react";

type Course = {
  id: number;
  title: string;
  code: string;
  progress: number;
  grade: string;
  instructor: string;
};

type Deadline = {
  id: number;
  task: string;
  course: string;
  date: string;
};

type Stats = {
  gpa: number;
  total_credits: number;
  upcoming_deadlines: number;
  active_courses: number;
};

interface DashboardClientProps {
  courses: Course[];
  deadlines: Deadline[];
  stats: Stats;
}

export function DashboardClient({ courses, deadlines, stats }: DashboardClientProps) {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex-1 p-8 pt-10">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl font-bold tracking-tighter text-foreground font-serif uppercase"
            >
              Welcome back, Rahul
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground mt-4 font-mono uppercase tracking-widest text-sm"
            >
              Academic Progress Overview
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 font-bold uppercase tracking-wider text-xs border border-primary brutalist-shadow"
          >
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full bg-background opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 bg-background"></span>
            </span>
            Fall Semester 2026
          </motion.div>
        </header>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[minmax(180px,auto)]"
        >
          {/* Quick Stats Bento */}
          <motion.div variants={item} className="md:col-span-2">
            <Card className="h-full bg-background border-border brutalist-shadow">
              <CardHeader className="border-b border-border bg-secondary/50">
                <CardTitle className="flex items-center text-lg uppercase tracking-widest font-mono text-sm text-primary"><TrendingUp className="mr-2 h-4 w-4" /> Performance Overview</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                <div className="flex flex-col">
                  <span className="text-5xl font-serif text-foreground">{stats.gpa}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">Cumulative GPA</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-5xl font-serif text-foreground">{stats.total_credits}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">Total Credits</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-5xl font-serif text-foreground">{stats.active_courses}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">Active Courses</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-5xl font-serif text-accent">{stats.upcoming_deadlines}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">Deadlines</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Deadlines Bento */}
          <motion.div variants={item} className="md:col-span-1 md:row-span-2">
            <Card className="h-full flex flex-col brutalist-shadow bg-background">
              <CardHeader className="border-b border-border bg-accent text-accent-foreground">
                <CardTitle className="flex items-center text-lg uppercase tracking-widest font-mono text-sm"><Calendar className="mr-2 h-4 w-4" /> Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pt-6">
                <div className="space-y-4">
                  {deadlines.map((deadline) => (
                    <div key={deadline.id} className="flex flex-col space-y-2 p-4 border border-border bg-secondary hover:border-primary transition-colors">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-sm uppercase tracking-wide">{deadline.task}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-mono px-2 py-1 bg-primary text-primary-foreground font-bold">{deadline.course}</span>
                        <div className="flex items-center text-xs text-accent font-bold">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(deadline.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Active Courses Bento */}
          <motion.div variants={item} className="md:col-span-2">
            <Card className="brutalist-shadow bg-background">
              <CardHeader className="border-b border-border bg-secondary/50">
                <CardTitle className="flex items-center text-lg uppercase tracking-widest font-mono text-sm text-primary"><BookOpen className="mr-2 h-4 w-4" /> Current Courses</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {courses.map((course) => (
                    <div key={course.id} className="group relative overflow-hidden border border-border bg-secondary p-5 transition-all hover:border-primary">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h4 className="font-bold uppercase tracking-wider text-sm mb-1">{course.title}</h4>
                          <p className="text-xs text-muted-foreground font-mono">{course.code} // {course.instructor}</p>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground font-serif text-xl border border-border">
                          {course.grade}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-mono uppercase">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-bold text-primary">{course.progress}%</span>
                        </div>
                        <div className="h-4 w-full overflow-hidden border border-border bg-background">
                          <motion.div 
                            className="h-full bg-primary" 
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ duration: 1, delay: 0.5, type: "spring", bounce: 0 }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

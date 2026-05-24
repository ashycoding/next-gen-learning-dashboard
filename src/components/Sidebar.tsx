"use client";

import { motion } from "framer-motion";
import { BookOpen, LayoutDashboard, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col h-screen sticky top-0 font-mono text-sm">
      <div className="p-6 border-b border-border">
        <h1 className="text-3xl font-bold font-serif text-primary tracking-tighter uppercase">
          Lumina
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href}>
              <div className={cn(
                "relative flex items-center space-x-3 px-4 py-3 transition-colors duration-200 uppercase tracking-widest text-xs",
                isActive ? "text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}>
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-primary"
                    initial={false}
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{link.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
      <div className="p-6 border-t border-border bg-secondary">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent flex items-center justify-center text-accent-foreground font-bold border border-border">
            RV
          </div>
          <div className="text-sm">
            <p className="font-bold text-foreground font-serif uppercase text-xs">Rahul Verma</p>
            <p className="text-muted-foreground text-[10px] tracking-widest uppercase">rahul@lumina.edu</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

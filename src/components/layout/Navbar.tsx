"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle, Bell, Menu } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  if (pathname === '/' || pathname === '/login' || pathname === '/signup') {
    return null;
  }

  return (
    <nav className="h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 w-full flex items-center px-4 md:px-6">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-4 md:hidden">
          <button className="text-muted-foreground hover:text-foreground">
            <Menu className="h-6 w-6" />
          </button>
          <Link href="/dashboard" className="text-lg font-bold text-cyan-400">
            AIFinCoach
          </Link>
        </div>
        
        <div className="hidden md:flex flex-1 items-center">
          <h2 className="text-lg font-semibold tracking-tight">
            Hi Student, <span className="text-muted-foreground font-normal">Welcome back!</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-cyan-500 ring-2 ring-background"></span>
          </button>
          <button className="flex items-center gap-2 p-1 pl-2 pr-3 bg-card border rounded-full hover:bg-muted transition-colors">
            <UserCircle className="h-6 w-6 text-muted-foreground" />
            <span className="text-sm font-medium">Profile</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

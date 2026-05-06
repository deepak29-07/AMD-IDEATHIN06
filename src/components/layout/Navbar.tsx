"use client";

import { Bell, Search, Menu } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { toast } from "sonner";

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const handleAction = (action: string) => {
    toast.info(`Clicked ${action} - this feature is coming soon!`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-xl">
      <div className="flex items-center lg:hidden">
        <button 
          onClick={onMenuClick}
          className="mr-4 rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <div className="flex flex-1 items-center space-x-4 lg:pl-0">
        <div className="relative hidden w-full max-w-md md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for meals, workouts, or metrics..."
            onKeyDown={(e) => e.key === 'Enter' && handleAction('Search')}
            className="h-10 w-full rounded-full border border-border bg-muted/50 pl-10 pr-4 text-sm font-medium transition-colors placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <ThemeSwitcher />
        
        <button 
          onClick={() => handleAction('Notifications')}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
        </button>

        <button 
          onClick={() => handleAction('Profile')}
          className="flex h-10 w-10 overflow-hidden rounded-full border-2 border-border"
        >
          {/* Avatar placeholder */}
          <div className="flex h-full w-full items-center justify-center bg-primary text-sm font-semibold text-primary-foreground">
            JD
          </div>
        </button>
      </div>
    </header>
  );
}

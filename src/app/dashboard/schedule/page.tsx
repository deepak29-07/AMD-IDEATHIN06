"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";

export default function SchedulePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Schedule</h1>
          <p className="mt-1 text-muted-foreground">Your health events and reminders.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-lg border border-border hover:bg-accent transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold px-2">May 2026</span>
          <button className="p-2 rounded-lg border border-border hover:bg-accent transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {[...Array(7)].map((_, i) => {
          const date = 6 + i;
          const isToday = date === 6;
          return (
            <div key={i} className="flex flex-col gap-2">
              <div className={`text-center p-2 rounded-xl border ${isToday ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' : 'bg-card border-border'}`}>
                <p className="text-xs font-medium opacity-80">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</p>
                <p className="text-xl font-bold">{date}</p>
              </div>
              
              <div className="space-y-2">
                {isToday && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[10px] font-medium text-blue-500"
                  >
                    <p className="flex items-center gap-1"><Clock className="h-2 w-2" /> 08:00 AM</p>
                    <p className="font-bold truncate">Morning Run</p>
                  </motion.div>
                )}
                {date % 2 === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-[10px] font-medium text-orange-500"
                  >
                    <p className="flex items-center gap-1"><Clock className="h-2 w-2" /> 12:00 PM</p>
                    <p className="font-bold truncate">Log Lunch</p>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Event Details</h3>
        <div className="flex items-center justify-center h-40 text-muted-foreground italic text-sm">
          Select an event to view details
        </div>
      </div>
    </div>
  );
}

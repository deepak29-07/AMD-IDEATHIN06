"use client";

import { motion } from "framer-motion";
import { Activity, Plus, TrendingUp } from "lucide-react";

export default function ActivityPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Activity</h1>
          <p className="mt-1 text-muted-foreground">Monitor your workouts and daily movement.</p>
        </div>
        <button className="flex items-center space-x-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-all active:scale-95">
          <Plus className="h-4 w-4" />
          <span>Log Workout</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Weekly Progress
          </h3>
          <div className="flex h-[200px] items-end justify-between space-x-2">
            {[30, 60, 45, 80, 40, 90, 50].map((h, i) => (
              <div key={i} className="w-full rounded-t-md bg-primary/20 hover:bg-primary transition-colors cursor-pointer" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-xs font-medium text-muted-foreground">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
          </div>
        </motion.div>

        <div className="space-y-4">
          {[
            { name: "Morning Run", duration: "45 min", kcal: 320, date: "Today" },
            { name: "Yoga", duration: "30 min", kcal: 120, date: "Yesterday" },
            { name: "Swimming", duration: "60 min", kcal: 450, date: "2 days ago" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                  <Activity className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.duration} • {item.kcal} kcal</p>
                </div>
              </div>
              <span className="text-xs font-medium text-muted-foreground">{item.date}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

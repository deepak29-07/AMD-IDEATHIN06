"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Activity, Flame, Droplets, Target, ArrowUpRight, ArrowDownRight, Clock, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function DashboardPage() {
  const [randomStats, setRandomStats] = useState([
    { name: "Calories Burned", value: "1,842", change: "+12.5%" },
    { name: "Active Minutes", value: "84", change: "+4.2%" },
    { name: "Water Intake", value: "2.1", change: "-1.1%" },
    { name: "Weight Goal", value: "68.5", change: "-0.5kg" },
  ]);

  const handleRefresh = () => {
    const newStats = randomStats.map(stat => ({
      ...stat,
      value: (parseFloat(stat.value.replace(',', '')) + (Math.random() * 10 - 5)).toFixed(stat.name === 'Water Intake' ? 1 : 0),
      change: (Math.random() > 0.5 ? '+' : '-') + (Math.random() * 5).toFixed(1) + '%'
    }));
    setRandomStats(newStats);
    toast.success("Dashboard data refreshed!");
  };

  const stats = [
    {
      name: "Calories Burned",
      value: randomStats[0].value,
      unit: "kcal",
      change: randomStats[0].change,
      trend: randomStats[0].change.startsWith('+') ? "up" : "down",
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      name: "Active Minutes",
      value: randomStats[1].value,
      unit: "min",
      change: randomStats[1].change,
      trend: randomStats[1].change.startsWith('+') ? "up" : "down",
      icon: Activity,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      name: "Water Intake",
      value: randomStats[2].value,
      unit: "L",
      change: randomStats[2].change,
      trend: randomStats[2].change.startsWith('+') ? "up" : "down",
      icon: Droplets,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      name: "Weight Goal",
      value: randomStats[3].value,
      unit: "kg",
      change: randomStats[3].change,
      trend: "down",
      icon: Target,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
          <p className="mt-1 text-muted-foreground">Here's your health summary for today.</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="flex items-center space-x-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-all hover:bg-accent active:scale-95"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center space-x-1 text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : stat.name === 'Weight Goal' ? 'text-green-500' : 'text-destructive'}`}>
                {stat.trend === "up" ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                <span>{stat.change}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
              <div className="mt-1 flex items-baseline space-x-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">{stat.value}</h2>
                <span className="text-sm font-medium text-muted-foreground">{stat.unit}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-2 rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Activity Level</h3>
              <p className="text-sm text-muted-foreground">Your active hours this week</p>
            </div>
            <select className="rounded-lg border border-border bg-background px-3 py-1 text-sm font-medium focus:border-primary focus:outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>

          <div className="flex h-[300px] items-end justify-between space-x-2 pt-6 pb-2">
            {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
              <div key={i} className="group relative flex w-full flex-col items-center justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1, type: "spring" }}
                  className="w-full max-w-[40px] rounded-t-md bg-primary/20 transition-colors group-hover:bg-primary"
                />
                <span className="mt-4 text-xs font-medium text-muted-foreground">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
                
                {/* Tooltip */}
                <div className="absolute -top-10 scale-0 rounded bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100">
                  {height * 12} kcal
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="font-semibold text-foreground">Upcoming Schedule</h3>
          <p className="mb-6 text-sm text-muted-foreground">Your planned meals and workouts.</p>
          
          <div className="space-y-6">
            {[
              { time: "08:00 AM", title: "Morning Run", type: "Workout", color: "bg-blue-500" },
              { time: "09:30 AM", title: "Oatmeal Bowl", type: "Breakfast", color: "bg-orange-500" },
              { time: "01:00 PM", title: "Grilled Chicken Salad", type: "Lunch", color: "bg-green-500" },
              { time: "06:00 PM", title: "Yoga Session", type: "Workout", color: "bg-purple-500" },
            ].map((item, i) => (
              <div key={i} className="relative flex gap-4 pl-4">
                <div className="absolute left-[7px] top-8 h-full w-[2px] bg-border last:hidden" />
                <div className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-background ${item.color}`} />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-xs font-medium text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{item.time}</span>
                  </div>
                  <p className="mt-1 font-medium text-foreground">{item.title}</p>
                  <span className="mt-1 inline-flex rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

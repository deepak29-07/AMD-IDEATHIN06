"use client";

import { motion } from "framer-motion";
import { Apple, Plus, Search } from "lucide-react";

export default function DietPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Diet Plan</h1>
          <p className="mt-1 text-muted-foreground">Manage your daily nutrition and meal logs.</p>
        </div>
        <button className="flex items-center space-x-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-all active:scale-95">
          <Plus className="h-4 w-4" />
          <span>Add Meal</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { name: "Breakfast", kcal: 450, time: "08:30 AM", items: ["Oatmeal", "Banana", "Coffee"] },
          { name: "Lunch", kcal: 650, time: "01:00 PM", items: ["Grilled Chicken", "Quinoa", "Salad"] },
          { name: "Snack", kcal: 200, time: "04:30 PM", items: ["Greek Yogurt", "Berries"] },
        ].map((meal, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Apple className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">{meal.time}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">{meal.name}</h3>
            <p className="text-sm text-primary font-medium">{meal.kcal} kcal</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {meal.items.map((item, j) => (
                <span key={j} className="rounded-full bg-accent px-2 py-1 text-xs font-medium text-muted-foreground">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-border p-12 text-center">
        <Apple className="mx-auto h-12 w-12 text-muted-foreground opacity-20" />
        <h3 className="mt-4 text-lg font-medium text-foreground">Log more meals</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
          Keep track of everything you eat to get a complete picture of your nutrition.
        </p>
      </div>
    </div>
  );
}

"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Flame, Footprints, Timer } from "lucide-react";
import { motion } from "framer-motion";

const metrics = [
  {
    id: "steps",
    label: "Steps",
    value: "8,432",
    target: "10,000",
    progress: 84,
    color: "var(--primary)",
    icon: Footprints,
  },
  {
    id: "calories",
    label: "Calories",
    value: "650",
    target: "800",
    progress: 81,
    color: "var(--destructive)",
    icon: Flame,
  },
  {
    id: "active",
    label: "Active Min",
    value: "45",
    target: "60",
    progress: 75,
    color: "var(--secondary)",
    icon: Timer,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ActivityOverview() {
  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show" 
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {metrics.map((metric) => (
        <motion.div key={metric.id} variants={item}>
          <Card className="hover:bg-card/80 transition-colors cursor-pointer">
            <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-4">
              <ProgressRing 
                progress={metric.progress} 
                size={100} 
                strokeWidth={8} 
                color={metric.color}
              >
                <metric.icon className="w-6 h-6 mb-1" style={{ color: metric.color }} />
              </ProgressRing>
              
              <div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{metric.label}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";

export function EnergyScore() {
  return (
    <Card className="bg-gradient-to-br from-card to-card/50 border-primary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Zap className="w-32 h-32 text-primary" />
      </div>
      <CardContent className="p-8 flex items-center justify-between z-10 relative">
        <div className="space-y-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">85 <span className="text-lg text-primary font-medium">/ 100</span></h2>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold mt-1">Energy Score</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-white">Optimal Readiness</p>
            <p className="text-xs text-muted-foreground max-w-[200px]">
              Your sleep and recovery are excellent today. Ready for a high-intensity workout.
            </p>
          </div>
        </div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ProgressRing progress={85} size={140} strokeWidth={12} color="var(--primary)" trackColor="var(--border)">
            <Zap className="w-8 h-8 text-primary mb-1" />
            <span className="font-bold text-2xl">85</span>
          </ProgressRing>
        </motion.div>
      </CardContent>
    </Card>
  );
}

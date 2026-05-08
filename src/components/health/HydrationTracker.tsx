"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Droplet, Plus } from "lucide-react";
import { motion } from "framer-motion";

export function HydrationTracker() {
  const [glasses, setGlasses] = useState(3);
  const target = 8;
  const progress = Math.min((glasses / target) * 100, 100);

  return (
    <Card className="glass relative overflow-hidden">
      <div 
        className="absolute bottom-0 left-0 right-0 bg-blue-500/10 transition-all duration-1000 ease-in-out -z-10" 
        style={{ height: `${progress}%` }} 
      />
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplet className="w-5 h-5 text-blue-500" /> Hydration
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center py-6">
        <motion.div 
          key={glasses}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl font-bold text-blue-500"
        >
          {glasses} <span className="text-2xl text-muted-foreground">/ {target}</span>
        </motion.div>
        <p className="text-muted-foreground mt-2 text-sm">Glasses of water today</p>
        
        <Button 
          variant="outline" 
          className="mt-8 rounded-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
          onClick={() => setGlasses(glasses + 1)}
        >
          <Plus className="w-4 h-4 mr-2" /> Add a Glass
        </Button>
      </CardContent>
    </Card>
  );
}

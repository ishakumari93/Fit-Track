"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Play, Square, Pause } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const workoutTypes = [
  { id: "running", label: "Running" },
  { id: "walking", label: "Walking" },
  { id: "cycling", label: "Cycling" },
  { id: "gym", label: "Strength" },
  { id: "yoga", label: "Yoga" },
  { id: "hiit", label: "HIIT" },
];

export function WorkoutTracker() {
  const [selectedType, setSelectedType] = useState(workoutTypes[0].id);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [time, setTime] = useState(0); // in seconds
  const [calories, setCalories] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
        // Mock calorie calculation (roughly 10 calories per minute)
        setCalories((prevTime) => Math.floor(prevTime / 6));
      }, 1000);
    } else {
      // @ts-ignore
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, isPaused]);

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsActive(false);
    setTime(0);
    setCalories(0);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="glass overflow-hidden border-primary/30 relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2" />
      
      <CardHeader>
        <CardTitle className="text-2xl">Live Workout</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {!isActive && (
          <div className="space-y-4">
            <label className="text-sm font-medium text-muted-foreground">Select Activity</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {workoutTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                    selectedType === type.id 
                      ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                      : "bg-background/50 border-border hover:bg-accent/10"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col items-center justify-center py-8">
          <AnimatePresence mode="popLayout">
            <motion.div
              key="timer"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl md:text-8xl font-black tabular-nums tracking-tighter"
              style={{
                fontVariantNumeric: "tabular-nums",
                color: isActive && !isPaused ? "var(--primary)" : "white"
              }}
            >
              {formatTime(time)}
            </motion.div>
          </AnimatePresence>
          
          {isActive && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 text-xl font-semibold text-muted-foreground"
            >
              <span className="text-destructive">🔥 {calories}</span>
              <span>kcal</span>
            </motion.div>
          )}
        </div>

        <div className="flex justify-center gap-4">
          {!isActive ? (
            <Button size="lg" variant="gradient" className="w-full text-lg rounded-full h-14" onClick={handleStart}>
              <Play className="w-6 h-6 mr-2 fill-current" /> Start Workout
            </Button>
          ) : (
            <>
              <Button size="icon" variant="outline" className="w-16 h-16 rounded-full border-2 border-border bg-background/50 hover:bg-accent/20" onClick={handlePause}>
                {isPaused ? <Play className="w-6 h-6 fill-current" /> : <Pause className="w-6 h-6 fill-current" />}
              </Button>
              <Button size="icon" variant="outline" className="w-16 h-16 rounded-full border-2 border-destructive text-destructive bg-destructive/10 hover:bg-destructive hover:text-white transition-colors" onClick={handleStop}>
                <Square className="w-6 h-6 fill-current" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

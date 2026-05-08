"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Activity } from "lucide-react";

export function BMICalculator() {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [bmi, setBmi] = useState<number | null>(22.9);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const calculatedBmi = weight / (heightInMeters * heightInMeters);
    setBmi(parseFloat(calculatedBmi.toFixed(1)));
  };

  const getStatus = (value: number) => {
    if (value < 18.5) return { label: "Underweight", color: "text-blue-500" };
    if (value < 25) return { label: "Normal", color: "text-green-500" };
    if (value < 30) return { label: "Overweight", color: "text-yellow-500" };
    return { label: "Obese", color: "text-red-500" };
  };

  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" /> BMI Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground flex justify-between">
              Weight <span>{weight} kg</span>
            </label>
            <input 
              type="range" 
              min="40" 
              max="150" 
              value={weight} 
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground flex justify-between">
              Height <span>{height} cm</span>
            </label>
            <input 
              type="range" 
              min="140" 
              max="220" 
              value={height} 
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
          
          <Button variant="outline" className="w-full" onClick={calculateBMI}>Calculate</Button>
        </div>

        {bmi && (
          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Your BMI</p>
              <p className={`text-xl font-bold ${getStatus(bmi).color}`}>{getStatus(bmi).label}</p>
            </div>
            <div className="text-4xl font-black">{bmi}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

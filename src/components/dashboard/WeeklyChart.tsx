"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { day: "Mon", calories: 650, activeMin: 45 },
  { day: "Tue", calories: 820, activeMin: 60 },
  { day: "Wed", calories: 450, activeMin: 30 },
  { day: "Thu", calories: 950, activeMin: 80 },
  { day: "Fri", calories: 700, activeMin: 50 },
  { day: "Sat", calories: 1200, activeMin: 120 },
  { day: "Sun", calories: 600, activeMin: 40 },
];

export function WeeklyChart() {
  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader>
        <CardTitle>Activity Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis 
                dataKey="day" 
                stroke="#52525b" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis
                stroke="#52525b"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} 
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#fafafa' }}
              />
              <Bar 
                dataKey="calories" 
                fill="var(--primary)" 
                radius={[4, 4, 0, 0]} 
                name="Calories Burned"
              />
              <Bar 
                dataKey="activeMin" 
                fill="var(--secondary)" 
                radius={[4, 4, 0, 0]} 
                name="Active Minutes"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { EnergyScore } from "@/components/dashboard/EnergyScore";
import { ActivityOverview } from "@/components/dashboard/ActivityOverview";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Moon } from "lucide-react";

export default function Home() {
  return (
    <DashboardLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Good Morning, Alex</h1>
        <p className="text-muted-foreground mt-1">Here is your health intelligence summary for today.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="col-span-1 lg:col-span-2 space-y-8">
          <EnergyScore />
          <ActivityOverview />
          <WeeklyChart />
        </div>

        <div className="col-span-1 space-y-8">
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Moon className="w-5 h-5 text-accent" />
                Sleep Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-3xl font-bold">7h 24m</p>
                  <p className="text-sm text-accent font-medium mt-1">Quality: 92% (Excellent)</p>
                </div>
                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <div className="bg-accent h-full rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

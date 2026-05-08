import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { HydrationTracker } from "@/components/health/HydrationTracker";
import { BMICalculator } from "@/components/health/BMICalculator";

export default function HealthPage() {
  return (
    <DashboardLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Health Metrics</h1>
        <p className="text-muted-foreground mt-1">Track your vital stats and daily habits.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <HydrationTracker />
        <BMICalculator />
      </div>
    </DashboardLayout>
  );
}

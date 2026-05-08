import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { WorkoutTracker } from "@/components/workouts/WorkoutTracker";

export default function WorkoutsPage() {
  return (
    <DashboardLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Workouts</h1>
        <p className="text-muted-foreground mt-1">Track your fitness journey and smash your goals.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="col-span-1">
          <WorkoutTracker />
        </div>
        
        <div className="col-span-1 space-y-8">
          {/* History placeholder */}
          <div className="rounded-2xl border border-border bg-card p-6 glass">
            <h2 className="text-xl font-bold mb-4">Recent History</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">R</div>
                  <div>
                    <p className="font-semibold">Morning Run</p>
                    <p className="text-xs text-muted-foreground">Today, 6:30 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">4.2 km</p>
                  <p className="text-xs text-muted-foreground">320 kcal</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-background rounded-xl border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">W</div>
                  <div>
                    <p className="font-semibold">Weight Training</p>
                    <p className="text-xs text-muted-foreground">Yesterday, 5:00 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">45 min</p>
                  <p className="text-xs text-muted-foreground">280 kcal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

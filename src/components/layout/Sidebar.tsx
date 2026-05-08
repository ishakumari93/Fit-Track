import Link from "next/link";
import { Home, Activity, Dumbbell, Utensils, Settings, LayoutDashboard } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-background glass hidden md:flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <Activity className="w-5 h-5 text-primary-foreground" />
        </div>
        <h1 className="font-bold text-xl tracking-tight">Fit-Track</h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent font-medium transition-colors">
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </Link>
        <Link href="/activity" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/10 hover:text-accent text-muted-foreground transition-colors">
          <Activity className="w-5 h-5" />
          Activity
        </Link>
        <Link href="/workouts" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/10 hover:text-accent text-muted-foreground transition-colors">
          <Dumbbell className="w-5 h-5" />
          Workouts
        </Link>
        <Link href="/nutrition" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/10 hover:text-accent text-muted-foreground transition-colors">
          <Utensils className="w-5 h-5" />
          Nutrition
        </Link>
      </nav>

      <div className="p-4 border-t border-border">
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/10 hover:text-accent text-muted-foreground transition-colors">
          <Settings className="w-5 h-5" />
          Settings
        </Link>
      </div>
    </aside>
  );
}

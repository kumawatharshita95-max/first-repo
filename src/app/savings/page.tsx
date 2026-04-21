"use client";

import { Target, TrendingUp, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

const goals = [
  { id: 1, name: "Emergency Fund", current: 1500, target: 3000, color: "bg-emerald-500" },
  { id: 2, name: "Summer Trip", current: 600, target: 1200, color: "bg-cyan-500" },
  { id: 3, name: "New Laptop", current: 800, target: 2000, color: "bg-purple-500" },
];

export default function SavingsPage() {
  return (
    <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-muted-foreground">Set targets and watch your money grow.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-cyan-400 transition-colors">
          <Plus className="h-4 w-4" />
          New Goal
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));
          return (
            <Card key={goal.id} className="glass border-border hover:border-cyan-500/30 transition-colors cursor-pointer">
              <CardHeader className="pb-2">
                <CardTitle className="flex justify-between items-center text-lg">
                  {goal.name}
                  <Target className="h-5 w-5 text-muted-foreground" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-3xl font-bold">${goal.current}</span>
                    <span className="text-sm text-muted-foreground mb-1">of ${goal.target}</span>
                  </div>
                  {/* Progress bar background */}
                  <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                    {/* Progress bar fill */}
                    <div 
                      className={`h-full ${goal.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{progress}% achieved</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <TrendingUp className="h-4 w-4" />
                    On track
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

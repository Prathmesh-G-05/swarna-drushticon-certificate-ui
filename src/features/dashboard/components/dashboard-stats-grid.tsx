import { BarChart3 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { DashboardStatCard } from "./dashboard-stat-card";

interface DashboardStat {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
}

interface DashboardStatsGridProps {
  stats: DashboardStat[];
}

export function DashboardStatsGrid({ stats }: DashboardStatsGridProps) {
  if (stats.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <BarChart3 className="size-6" />
          </div>

          <h3 className="text-sm font-semibold">No statistics available</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Dashboard statistics will appear here once data is available.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <DashboardStatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          description={stat.description}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}

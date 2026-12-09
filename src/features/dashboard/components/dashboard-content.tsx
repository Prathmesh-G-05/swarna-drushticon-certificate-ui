import { DashboardHeader } from "./dashboard-header";
import { DashboardRecentActivity } from "./dashboard-recent-activity";
import { DashboardStatsGrid } from "./dashboard-stats-grid";

export function DashboardContent() {
  return (
    <div className="space-y-8">
      <DashboardHeader />

      <section>
        <h2 className="mb-4 text-lg font-semibold">
          Overview
        </h2>

        <DashboardStatsGrid stats={[]} />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">
          Recent Activity
        </h2>

        <DashboardRecentActivity />
      </section>
    </div>
  );
}
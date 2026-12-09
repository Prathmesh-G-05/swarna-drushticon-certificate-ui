import { Activity } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardRecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Latest participant and certificate activities.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Activity className="size-6" />
          </div>

          <h3 className="text-sm font-semibold">No recent activity</h3>

          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Recent participant and certificate activities will appear here.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

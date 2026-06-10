"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";

// Placeholder with demo data; replaces with real DB query later
const demoActivities = [
  { id: "1", type: "sale" as const, description: "New sales order #SO-2024-0042", amount: 8450, timestamp: new Date(Date.now() - 1000 * 60 * 12) },
  { id: "2", type: "purchase" as const, description: "Purchase order #PO-2024-0187 received", amount: 3200, timestamp: new Date(Date.now() - 1000 * 60 * 45) },
  { id: "3", type: "payment" as const, description: "Payment received from Acme Corp", amount: 12000, timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) },
  { id: "4", type: "stock" as const, description: "Low stock alert: Premium Widget X7", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3) },
  { id: "5", type: "employee" as const, description: "Jane Doe marked as on leave", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4) },
] as const;

export function DashboardRecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {demoActivities.map((activity) => (
            <li
              key={activity.id}
              className="flex items-start gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {activity.description}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-xs text-muted-foreground">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                  {"amount" in activity && activity.amount != null && (
                    <p className="text-xs font-medium text-emerald-600">
                      +${activity.amount.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

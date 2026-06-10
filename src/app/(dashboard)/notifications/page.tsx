"use client";

import { Bell } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Stay updated on your business activities."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Bell className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">No new notifications.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Notifications will appear here when events occur in your organization.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

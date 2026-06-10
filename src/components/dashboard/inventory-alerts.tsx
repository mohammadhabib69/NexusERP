"use client";

import { AlertTriangle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface InventoryAlert {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  reorderPoint: number;
  warehouseName: string;
}

export function DashboardInventoryAlerts({ alerts }: { alerts: InventoryAlert[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          Inventory Alerts
          {alerts.length > 0 && (
            <Badge variant="destructive" className="ml-1 text-[10px]">{alerts.length}</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground">All stock levels are healthy.</p>
        ) : (
          <ul className="space-y-3">
            {alerts.map((alert) => (
              <li key={alert.id} className="flex items-start gap-3 p-2.5 rounded-md bg-destructive/5 border border-destructive/10">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{alert.productName}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">SKU: {alert.sku}</span>
                    <span className="text-xs text-muted-foreground">|</span>
                    <span className="text-xs text-destructive font-medium">{alert.quantity} / {alert.reorderPoint} units</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{alert.warehouseName}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

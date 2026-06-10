"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export interface TopProduct {
  id: string;
  name: string;
  quantity: number;
}

export function DashboardTopProducts({ products }: { products: TopProduct[] }) {
  const maxQty = Math.max(...products.map((p) => p.quantity), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Top Products</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {products.length === 0 ? (
          <p className="text-sm text-muted-foreground">No sales data yet.</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium truncate">{product.name}</span>
                <span className="text-muted-foreground tabular-nums">{product.quantity} units</span>
              </div>
              <Progress value={(product.quantity / maxQty) * 100} className="h-2" />
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { Warehouse } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Warehouse as WarehouseType } from "@prisma/client";

export function InventoryTabs({ productTable, warehouses }: { productTable: React.ReactNode; warehouses: WarehouseType[] }) {
  return (
    <Tabs defaultValue="products">
      <TabsList>
        <TabsTrigger value="products">Products</TabsTrigger>
        <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
      </TabsList>
      <TabsContent value="products" className="mt-4">
        {productTable}
      </TabsContent>
      <TabsContent value="warehouses" className="mt-4">
        {warehouses.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">No warehouses found.</CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warehouses.map((w) => (
              <Card key={w.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Warehouse className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{w.name}</p>
                      <p className="text-xs text-muted-foreground">{w.city ?? w.address ?? "No address"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

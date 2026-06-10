"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function PurchaseTabs({ orderTable, invoiceTable }: { orderTable: React.ReactNode; invoiceTable: React.ReactNode }) {
  return (
    <Tabs defaultValue="orders">
      <TabsList>
        <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
        <TabsTrigger value="invoices">Invoices</TabsTrigger>
      </TabsList>
      <TabsContent value="orders" className="mt-4">{orderTable}</TabsContent>
      <TabsContent value="invoices" className="mt-4">{invoiceTable}</TabsContent>
    </Tabs>
  );
}

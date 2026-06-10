"use client";

import { Package, Plus, Warehouse } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getProducts, getWarehouses } from "@/server/queries/inventory";
import { formatCurrency } from "@/lib/utils";
import type { ProductListItem } from "@/server/queries/inventory";
import { InventoryTabs } from "./inventory-tabs";

const productColumns = [
  { accessorKey: "sku" as const, header: "SKU" },
  {
    accessorKey: "name" as const,
    header: "Product",
    cell: ({ row }: { row: { original: ProductListItem } }) => (
      <div>
        <p className="font-medium">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.category ?? "Uncategorized"}</p>
      </div>
    ),
  },
  {
    accessorKey: "costPrice" as const,
    header: "Cost",
    cell: ({ row }: { row: { original: ProductListItem } }) => formatCurrency(row.original.costPrice),
  },
  {
    accessorKey: "sellingPrice" as const,
    header: "Selling",
    cell: ({ row }: { row: { original: ProductListItem } }) => formatCurrency(row.original.sellingPrice),
  },
  {
    accessorKey: "status" as const,
    header: "Status",
    cell: ({ row }: { row: { original: ProductListItem } }) => {
      const status = row.original.status;
      return <Badge variant={status === "ACTIVE" ? "default" : "secondary"}>{status}</Badge>;
    },
  },
  {
    accessorKey: "inventoryCount" as const,
    header: "Stock",
    cell: ({ row }: { row: { original: ProductListItem } }) => row.original.inventoryCount ?? 0,
  },
];

function StatCard({ title, value, icon: Icon }: { title: string; value: number; icon: React.ElementType }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{title}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function InventoryPage() {
  const { data: productsResult } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const { data: warehousesResult } = useQuery({
    queryKey: ["warehouses"],
    queryFn: getWarehouses,
  });

  const products = productsResult?.data ?? [];
  const warehouses = warehousesResult?.data ?? [];

  return (
    <div className="space-y-6">
      <PageHeader title="Inventory" description="Manage products, warehouses, and stock levels.">
        <Button size="sm" >
          <Link href="/inventory/new" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Products" value={products.length} icon={Package} />
        <StatCard title="Warehouses" value={warehouses.length} icon={Warehouse} />
        <StatCard title="Active" value={products.filter((p) => p.status === "ACTIVE").length} icon={Package} />
        <StatCard title="Low Stock" value={products.filter((p) => (p.inventoryCount ?? 0) <= 10).length} icon={Package} />
      </div>

      <InventoryTabs
        productTable={
          <DataTable
            columns={productColumns}
            data={products}
            emptyMessage="No products found."
          />
        }
        warehouses={warehouses}
      />
    </div>
  );
}
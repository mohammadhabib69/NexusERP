"use client";

import { Truck, Plus } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getSuppliers } from "@/server/queries/suppliers";
import { formatCurrency } from "@/lib/utils";

function StatCard({ title, value, icon: Icon }: { title: string; value: number; icon: React.ElementType }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10"><Icon className="w-4 h-4 text-primary" /></div>
        <div><p className="text-xs text-muted-foreground">{title}</p><p className="text-xl font-bold">{value}</p></div>
      </CardContent>
    </Card>
  );
}

const columns = [
  { accessorKey: "name" as const, header: "Name" },
  { accessorKey: "email" as const, header: "Email" },
  { accessorKey: "phone" as const, header: "Phone" },
  {
    accessorKey: "city" as const,
    header: "Location",
    cell: ({ row }: { row: { original: { city: string | null; country: string | null } } }) =>
      [row.original.city, row.original.country].filter(Boolean).join(", ") || "—",
  },
  { accessorKey: "creditLimit" as const, header: "Credit Limit", cell: ({ row }: { row: { original: { creditLimit: unknown } } }) => formatCurrency(row.original.creditLimit as number | null) },
  {
    accessorKey: "isActive" as const,
    header: "Status",
    cell: ({ row }: { row: { original: { isActive: boolean } } }) => (
      <Badge variant={row.original.isActive ? "default" : "destructive"}>{row.original.isActive ? "Active" : "Inactive"}</Badge>
    ),
  },
];

export default function SuppliersPage() {
  const { data: result } = useQuery({
    queryKey: ["suppliers"],
    queryFn: getSuppliers,
  });

  const suppliers = result?.data ?? [];

  return (
    <div className="space-y-6">
      <PageHeader title="Suppliers" description="Manage your supplier directory.">
        <Button size="sm" ><Link href="/suppliers/new" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80"><Plus className="w-4 h-4 mr-2" />Add Supplier</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total" value={suppliers.length} icon={Truck} />
        <StatCard title="Active" value={suppliers.filter((s) => s.isActive).length} icon={Truck} />
        <StatCard title="Countries" value={new Set(suppliers.map((s) => s.country).filter(Boolean)).size} icon={Truck} />
        <StatCard title="Avg Rating" value={Math.round(suppliers.reduce((acc, s) => acc + (s.rating ?? 0), 0) / (suppliers.length || 1))} icon={Truck} />
      </div>

      <DataTable columns={columns} data={suppliers} emptyMessage="No suppliers found." />
    </div>
  );
}
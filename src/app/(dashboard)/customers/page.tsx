"use client";

import { useQuery } from "@tanstack/react-query";
import { Users, UserPlus, Building2, User } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getCustomers } from "@/server/queries/customers";
import { formatCurrency } from "@/lib/utils";

const columns = [
  {
    accessorKey: "name" as const,
    header: "Name",
    cell: ({ row }: { row: { original: { name: string; email: string | null } } }) => (
      <div>
        <p className="font-medium">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.email ?? "—"}</p>
      </div>
    ),
  },
  {
    accessorKey: "type" as const,
    header: "Type",
    cell: ({ row }: { row: { original: { type: string } } }) => (
      <Badge variant={row.original.type === "COMPANY" ? "default" : "outline"}>
        {row.original.type === "COMPANY" ? "Company" : "Individual"}
      </Badge>
    ),
  },
  { accessorKey: "phone" as const, header: "Phone" },
  {
    accessorKey: "city" as const,
    header: "Location",
    cell: ({ row }: { row: { original: { city: string | null; country: string | null } } }) =>
      [row.original.city, row.original.country].filter(Boolean).join(", ") || "—",
  },
  {
    accessorKey: "lifetimeValue" as const,
    header: "Lifetime Value",
    cell: ({ row }: { row: { original: { lifetimeValue: unknown } } }) =>
      formatCurrency(row.original.lifetimeValue as number | null),
  },
  {
    accessorKey: "isActive" as const,
    header: "Status",
    cell: ({ row }: { row: { original: { isActive: boolean } } }) => (
      <Badge variant={row.original.isActive ? "default" : "destructive"}>
        {row.original.isActive ? "Active" : "Inactive"}
      </Badge>
    ),
  },
];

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

export default function CustomersPage() {
  const { data: result, isLoading } = useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });

  const customers = result?.data ?? [];

  return (
    <div className="space-y-6">
      <PageHeader title="Customers" description="Manage your customer records and CRM.">
        <Link
          href="/customers/new"
          className={buttonVariants({ variant: "default", size: "sm" })}
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Add Customer
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total" value={customers.length} icon={Users} />
        <StatCard title="Companies" value={customers.filter((c) => c.type === "COMPANY").length} icon={Building2} />
        <StatCard title="Individuals" value={customers.filter((c) => c.type === "INDIVIDUAL").length} icon={User} />
        <StatCard title="Active" value={customers.filter((c) => c.isActive).length} icon={Users} />
      </div>

      <DataTable columns={columns} data={customers} emptyMessage="No customers found." />
    </div>
  );
}
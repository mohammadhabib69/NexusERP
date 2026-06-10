"use client";

import { FileText, Plus } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getSalesOrders, getInvoices } from "@/server/queries/sales";
import { formatCurrency, formatDate } from "@/lib/utils";
import { SalesTabs } from "./sales-tabs";

function StatCard({ title, value, icon: Icon }: { title: string; value: number | string; icon: React.ElementType }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10"><Icon className="w-4 h-4 text-primary" /></div>
        <div><p className="text-xs text-muted-foreground">{title}</p><p className="text-xl font-bold">{value}</p></div>
      </CardContent>
    </Card>
  );
}

const soColumns = [
  { accessorKey: "orderNumber" as const, header: "SO Number" },
  { accessorKey: "customer" as const, header: "Customer", cell: ({ row }: { row: { original: { customer: string | null } } }) => row.original.customer ?? "—" },
  { accessorKey: "orderDate" as const, header: "Date", cell: ({ row }: { row: { original: { orderDate: Date } } }) => formatDate(row.original.orderDate) },
  { accessorKey: "totalAmount" as const, header: "Total", cell: ({ row }: { row: { original: { totalAmount: unknown; currency: string } } }) => formatCurrency(row.original.totalAmount as number | null, row.original.currency) },
  {
    accessorKey: "status" as const,
    header: "Status",
    cell: ({ row }: { row: { original: { status: string } } }) => {
      const s = row.original.status;
      const variant = s === "DELIVERED" || s === "INVOICED" ? "default" : ["CANCELLED", "RETURNED"].includes(s) ? "destructive" : "secondary";
      return <Badge variant={variant}>{s}</Badge>;
    },
  },
];

const invColumns = [
  { accessorKey: "invoiceNumber" as const, header: "Invoice Number" },
  { accessorKey: "customer" as const, header: "Customer", cell: ({ row }: { row: { original: { customer: string | null } } }) => row.original.customer ?? "—" },
  { accessorKey: "issueDate" as const, header: "Issue Date", cell: ({ row }: { row: { original: { issueDate: Date } } }) => formatDate(row.original.issueDate) },
  { accessorKey: "dueDate" as const, header: "Due Date", cell: ({ row }: { row: { original: { dueDate: Date } } }) => formatDate(row.original.dueDate) },
  { accessorKey: "totalAmount" as const, header: "Total", cell: ({ row }: { row: { original: { totalAmount: unknown; currency: string } } }) => formatCurrency(row.original.totalAmount as number | null, row.original.currency) },
  { accessorKey: "balanceDue" as const, header: "Balance Due", cell: ({ row }: { row: { original: { balanceDue: unknown; currency: string } } }) => formatCurrency(row.original.balanceDue as number | null, row.original.currency) },
  {
    accessorKey: "status" as const,
    header: "Status",
    cell: ({ row }: { row: { original: { status: string } } }) => {
      const s = row.original.status;
      const variant = s === "PAID" ? "default" : s === "OVERDUE" ? "destructive" : "secondary";
      return <Badge variant={variant}>{s}</Badge>;
    },
  },
];

export default function SalesPage() {
  const { data: soResult } = useQuery({
    queryKey: ["salesOrders"],
    queryFn: getSalesOrders,
  });

  const { data: invResult } = useQuery({
    queryKey: ["invoices"],
    queryFn: getInvoices,
  });

  const orders = soResult?.data ?? [];
  const invoices = invResult?.data ?? [];

  const totalSales = orders.reduce((acc, o) => acc + ((o.totalAmount as { toNumber?: () => number })?.toNumber?.() ?? 0), 0);
  const outstandingRevenue = invoices
    .filter((i) => ["SENT", "PARTIALLY_PAID", "OVERDUE"].includes(i.status))
    .reduce((acc, i) => acc + ((i.balanceDue as unknown as { toNumber?: () => number })?.toNumber?.() ?? 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Sales" description="Manage sales orders and customer invoices.">
        <Button size="sm" ><Link href="/sales/new" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80"><Plus className="w-4 h-4 mr-2" />New Sale</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Orders" value={orders.length} icon={FileText} />
        <StatCard title="Pending" value={orders.filter((o) => ["DRAFT", "CONFIRMED", "PICKING"].includes(o.status)).length} icon={FileText} />
        <StatCard title="Total Sales Value" value={formatCurrency(totalSales)} icon={FileText} />
        <StatCard title="Outstanding Revenue" value={formatCurrency(outstandingRevenue)} icon={FileText} />
      </div>

      <SalesTabs
        orderTable={<DataTable columns={soColumns} data={orders} emptyMessage="No sales orders found." />}
        invoiceTable={<DataTable columns={invColumns} data={invoices} emptyMessage="No invoices found." />}
      />
    </div>
  );
}
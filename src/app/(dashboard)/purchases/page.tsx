"use client";

import { ShoppingCart, Plus } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getPurchaseOrders, getPurchaseInvoices } from "@/server/queries/purchases";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PurchaseTabs } from "./purchase-tabs";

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

const poColumns = [
  { accessorKey: "orderNumber" as const, header: "PO Number" },
  { accessorKey: "supplier" as const, header: "Supplier", cell: ({ row }: { row: { original: { supplier: string | null } } }) => row.original.supplier ?? "—" },
  { accessorKey: "orderDate" as const, header: "Date", cell: ({ row }: { row: { original: { orderDate: Date } } }) => formatDate(row.original.orderDate) },
  { accessorKey: "totalAmount" as const, header: "Total", cell: ({ row }: { row: { original: { totalAmount: unknown; currency: string } } }) => formatCurrency(row.original.totalAmount as number | null, row.original.currency) },
  {
    accessorKey: "status" as const,
    header: "Status",
    cell: ({ row }: { row: { original: { status: string } } }) => {
      const s = row.original.status;
      const variant = s === "RECEIVED" ? "default" : s === "SENT" ? "secondary" : "outline";
      return <Badge variant={variant}>{s.replace("_", " ")}</Badge>;
    },
  },
];

const invColumns = [
  { accessorKey: "invoiceNumber" as const, header: "Invoice Number" },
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
      return <Badge variant={variant}>{s.replace("_", " ")}</Badge>;
    },
  },
];

export default function PurchasesPage() {
  const { data: poResult } = useQuery({
    queryKey: ["purchaseOrders"],
    queryFn: getPurchaseOrders,
  });

  const { data: invResult } = useQuery({
    queryKey: ["purchaseInvoices"],
    queryFn: getPurchaseInvoices,
  });

  const pos = poResult?.data ?? [];
  const invoices = invResult?.data ?? [];

  const totalPoValue = pos.reduce((acc, po) => acc + ((po.totalAmount as { toNumber?: () => number })?.toNumber?.() ?? 0), 0);
  const totalInvBalance = invoices.reduce((acc, inv) => acc + ((inv.balanceDue as unknown as { toNumber?: () => number })?.toNumber?.() ?? 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Purchases" description="Manage purchase orders and supplier invoices.">
        <Button size="sm" ><Link href="/purchases/new" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80"><Plus className="w-4 h-4 mr-2" />New PO</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total POs" value={pos.length} icon={ShoppingCart} />
        <StatCard title="Pending" value={pos.filter((p) => ["DRAFT", "SENT"].includes(p.status)).length} icon={ShoppingCart} />
        <StatCard title="PO Value" value={formatCurrency(totalPoValue)} icon={ShoppingCart} />
        <StatCard title="Outstanding Payables" value={formatCurrency(totalInvBalance)} icon={ShoppingCart} />
      </div>

      <PurchaseTabs
        orderTable={<DataTable columns={poColumns} data={pos} emptyMessage="No purchase orders found." />}
        invoiceTable={<DataTable columns={invColumns} data={invoices} emptyMessage="No invoices found." />}
      />
    </div>
  );
}
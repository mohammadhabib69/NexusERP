"use client";

import { useQuery } from "@tanstack/react-query";
import { Wallet, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { DataTable } from "@/components/shared/data-table";
import {
  getTransactions,
  getAccounts,
  getExpenses,
} from "@/server/queries/finance";
import { formatCurrency, formatDate } from "@/lib/utils";

const txnColumns = [
  { accessorKey: "transactionNumber", header: "Txn #" },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }: { row: { original: { date: Date } } }) =>
      formatDate(row.original.date),
  },
  { accessorKey: "type", header: "Type" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }: { row: { original: { amount: unknown; currency: string } } }) =>
      formatCurrency(row.original.amount as number | null, row.original.currency),
  },
  {
    accessorKey: "debitAccount",
    header: "Debit Account",
    cell: ({ row }: { row: { original: { debitAccount: { name: string } | null } } }) =>
      row.original.debitAccount?.name ?? "—",
  },
  {
    accessorKey: "creditAccount",
    header: "Credit Account",
    cell: ({ row }: { row: { original: { creditAccount: { name: string } | null } } }) =>
      row.original.creditAccount?.name ?? "—",
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }: { row: { original: { description: string | null } } }) =>
      row.original.description ?? "—",
  },
];

const accountColumns = [
  { accessorKey: "code", header: "Code" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "type", header: "Type" },
  {
    accessorKey: "currentBalance",
    header: "Balance",
    cell: ({ row }: { row: { original: { currentBalance: unknown; currency: string } } }) =>
      formatCurrency(row.original.currentBalance as number | null, row.original.currency),
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }: { row: { original: { isActive: boolean } } }) => (
      <Badge variant={row.original.isActive ? "default" : "secondary"}>
        {row.original.isActive ? "Active" : "Inactive"}
      </Badge>
    ),
  },
];

const expenseColumns = [
  { accessorKey: "expenseNumber", header: "Expense #" },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }: { row: { original: { date: Date } } }) =>
      formatDate(row.original.date),
  },
  { accessorKey: "description", header: "Description" },
  { accessorKey: "category", header: "Category" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }: { row: { original: { amount: unknown; currency: string } } }) =>
      formatCurrency(row.original.amount as number | null, row.original.currency),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }: { row: { original: { status: string } } }) => (
      <Badge
        variant={
          row.original.status === "paid"
            ? "default"
            : row.original.status === "rejected"
            ? "destructive"
            : "secondary"
        }
      >
        {row.original.status}
      </Badge>
    ),
  },
];

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) {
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

export function FinanceClient() {
  const txnQuery = useQuery({
    queryKey: ["transactions"],
    queryFn: getTransactions,
  });
  const accountQuery = useQuery({ queryKey: ["accounts"], queryFn: getAccounts });
  const expQuery = useQuery({ queryKey: ["expenses"], queryFn: getExpenses });

  const transactions = txnQuery.data?.data ?? [];
  const accounts = accountQuery.data?.data ?? [];
  const expenses = expQuery.data?.data ?? [];

  const totalBalance = accounts
    .filter((a) => a.type === "ASSET")
    .reduce(
      (acc, a) =>
        acc + ((a.currentBalance as unknown as { toNumber?: () => number })?.toNumber?.() ?? 0),
      0
    );
  const totalLiabilities = accounts
    .filter((a) => a.type === "LIABILITY")
    .reduce(
      (acc, a) =>
        acc + ((a.currentBalance as unknown as { toNumber?: () => number })?.toNumber?.() ?? 0),
      0
    );
  const totalExpenses = expenses
    .filter((e) => e.status === "paid" || e.status === "approved")
    .reduce(
      (acc, e) =>
        acc + ((e.amount as unknown as { toNumber?: () => number })?.toNumber?.() ?? 0),
      0
    );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Finance"
        description="Track income, expenses, accounts, and transactions."
      >
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          New Transaction
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Assets" value={formatCurrency(totalBalance)} icon={Wallet} />
        <StatCard title="Total Liabilities" value={formatCurrency(totalLiabilities)} icon={Wallet} />
        <StatCard title="Net Equity" value={formatCurrency(totalBalance - totalLiabilities)} icon={Wallet} />
        <StatCard title="Total Expenses" value={formatCurrency(totalExpenses)} icon={Wallet} />
      </div>

      <Tabs defaultValue="transactions">
        <TabsList>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
        </TabsList>
        <TabsContent value="transactions" className="mt-4">
          {txnQuery.isLoading ? (
            <Skeleton className="h-80 w-full" />
          ) : (
            <DataTable
              columns={txnColumns}
              data={transactions}
              emptyMessage="No transactions found."
            />
          )}
        </TabsContent>
        <TabsContent value="accounts" className="mt-4">
          {accountQuery.isLoading ? (
            <Skeleton className="h-80 w-full" />
          ) : (
            <DataTable
              columns={accountColumns}
              data={accounts}
              emptyMessage="No accounts found."
            />
          )}
        </TabsContent>
        <TabsContent value="expenses" className="mt-4">
          {expQuery.isLoading ? (
            <Skeleton className="h-80 w-full" />
          ) : (
            <DataTable
              columns={expenseColumns}
              data={expenses}
              emptyMessage="No expenses found."
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
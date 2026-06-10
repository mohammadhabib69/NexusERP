"use client";

import { ArrowDownRight, ArrowUpRight, DollarSign, Package, Users, TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface Stat {
  monthlyRevenue: number;
  monthlyExpenses: number;
  totalCustomers: number;
  totalProducts: number;
  lowStockProducts: number;
  outstandingRevenue: number;
  outstandingPayables: number;
}

export function DashboardStatsCards({ stats }: { stats: Stat }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Monthly Revenue"
        value={formatCurrency(stats.monthlyRevenue)}
        subtitle={`${formatCurrency(stats.outstandingRevenue)} outstanding`}
        icon={DollarSign}
        trend={stats.monthlyRevenue >= stats.monthlyExpenses ? "up" : "down"}
      />
      <StatCard
        title="Monthly Expenses"
        value={formatCurrency(stats.monthlyExpenses)}
        subtitle={`${formatCurrency(stats.outstandingPayables)} payables`}
        icon={TrendingUp}
        trend={stats.monthlyExpenses > stats.monthlyRevenue ? "down" : "up"}
      />
      <StatCard
        title="Total Customers"
        value={formatNumber(stats.totalCustomers)}
        subtitle="Active accounts"
        icon={Users}
      />
      <StatCard
        title="Products"
        value={formatNumber(stats.totalProducts)}
        subtitle={`${stats.lowStockProducts} low stock alerts`}
        icon={Package}
        alert={stats.lowStockProducts > 0}
      />
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  alert,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: "up" | "down";
  alert?: boolean;
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold tracking-tight">{value}</p>
            {subtitle && (
              <div className="flex items-center gap-1 text-xs">
                {trend && (
                  trend === "up" ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 text-red-600" />
                  )
                )}
                <span className={alert ? "text-destructive font-medium" : "text-muted-foreground"}>
                  {subtitle}
                </span>
              </div>
            )}
          </div>
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

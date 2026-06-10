import { Suspense } from "react";

import { DashboardStatsCards } from "@/components/dashboard/stats-cards";
import { DashboardRevenueChart } from "@/components/dashboard/revenue-chart";
import { DashboardTopProducts } from "@/components/dashboard/top-products";
import { DashboardInventoryAlerts } from "@/components/dashboard/inventory-alerts";
import { DashboardRecentActivity } from "@/components/dashboard/recent-activity";
import { Skeleton } from "@/components/ui/skeleton";
import { getDashboardStats, getRevenueChartData, getTopProducts, getInventoryAlerts } from "@/server/queries/dashboard";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const statsResult = await getDashboardStats();
  const chartResult = await getRevenueChartData();
  const productsResult = await getTopProducts();
  const alertsResult = await getInventoryAlerts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your business performance and key metrics.
        </p>
      </div>

      <Suspense fallback={<StatsSkeleton />}>
        <DashboardStatsCards
          stats={
            statsResult.success
              ? statsResult.data
              : {
                  monthlyRevenue: 0,
                  monthlyExpenses: 0,
                  totalCustomers: 0,
                  totalProducts: 0,
                  lowStockProducts: 0,
                  outstandingRevenue: 0,
                  outstandingPayables: 0,
                }
          }
        />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Suspense fallback={<CardSkeleton />}>
            <DashboardRevenueChart
              data={chartResult.success ? chartResult.data : []}
            />
          </Suspense>
        </div>
        <div>
          <Suspense fallback={<CardSkeleton />}>
            <DashboardInventoryAlerts
              alerts={alertsResult.success ? alertsResult.data : []}
            />
          </Suspense>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense fallback={<CardSkeleton />}>
          <DashboardTopProducts
            products={productsResult.success ? productsResult.data : []}
          />
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <DashboardRecentActivity />
        </Suspense>
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-28 w-full rounded-lg" />
      ))}
    </div>
  );
}

function CardSkeleton() {
  return <Skeleton className="h-80 w-full rounded-lg" />;
}

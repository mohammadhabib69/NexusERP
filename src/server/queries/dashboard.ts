import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export async function getDashboardStats() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { organizationId: true },
    });

    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const orgId = dbUser.organizationId;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalRevenue,
      totalExpenses,
      totalCustomers,
      totalProducts,
      totalEmployees,
      monthlyRevenueAgg,
      monthlyExpensesAgg,
      outstandingInvoices,
      outstandingPayables,
    ] = await Promise.all([
      prisma.invoice.aggregate({
        where: { organizationId: orgId, status: { in: ["PAID", "PARTIALLY_PAID"] } },
        _sum: { amountPaid: true },
      }),
      prisma.expense.aggregate({
        where: { organizationId: orgId, status: { in: ["approved", "paid"] } },
        _sum: { amount: true },
      }),
      prisma.customer.count({ where: { organizationId: orgId, isActive: true } }),
      prisma.product.count({ where: { organizationId: orgId, status: "ACTIVE" } }),
      prisma.employee.count({ where: { organizationId: orgId, status: { in: ["ACTIVE", "ON_LEAVE"] } } }),
      prisma.invoice.aggregate({
        where: { organizationId: orgId, issueDate: { gte: startOfMonth }, status: { in: ["PAID", "PARTIALLY_PAID"] } },
        _sum: { amountPaid: true },
      }),
      prisma.expense.aggregate({
        where: { organizationId: orgId, date: { gte: startOfMonth }, status: { in: ["approved", "paid"] } },
        _sum: { amount: true },
      }),
      prisma.invoice.aggregate({
        where: { organizationId: orgId, status: { in: ["SENT", "PARTIALLY_PAID", "OVERDUE"] } },
        _sum: { balanceDue: true },
      }),
      prisma.purchaseInvoice.aggregate({
        where: { organizationId: orgId, status: { in: ["SENT", "PARTIALLY_PAID", "OVERDUE"] } },
        _sum: { balanceDue: true },
      }),
    ]);

    // Count low-stock products manually
    const inventoryItems = await prisma.inventoryItem.findMany({
      where: {
        product: {
          organizationId: orgId,
          status: "ACTIVE",
          isTrackable: true,
        },
      },
      include: { product: { select: { reorderPoint: true } } },
    });
    const lowStockProducts = inventoryItems.filter(
      (i) => i.availableQuantity <= i.product.reorderPoint
    ).length;

    return {
      success: true as const,
      data: {
        totalRevenue: totalRevenue._sum.amountPaid?.toNumber() ?? 0,
        totalExpenses: totalExpenses._sum.amount?.toNumber() ?? 0,
        totalCustomers,
        totalProducts,
        totalEmployees,
        lowStockProducts,
        monthlyRevenue: monthlyRevenueAgg._sum.amountPaid?.toNumber() ?? 0,
        monthlyExpenses: monthlyExpensesAgg._sum.amount?.toNumber() ?? 0,
        outstandingRevenue: outstandingInvoices._sum.balanceDue?.toNumber() ?? 0,
        outstandingPayables: outstandingPayables._sum?.balanceDue?.toNumber() ?? 0,
      },
    };
  } catch (err) {
    return {
      success: false as const,
      error: err instanceof Error ? err.message : "Failed to load dashboard stats",
      code: "QUERY_ERROR",
    };
  }
}

export async function getRevenueChartData(year?: number) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { organizationId: true },
    });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const orgId = dbUser.organizationId;
    const targetYear = year ?? new Date().getFullYear();

    const invoices = await prisma.invoice.findMany({
      where: {
        organizationId: orgId,
        issueDate: { gte: new Date(targetYear, 0, 1), lt: new Date(targetYear + 1, 0, 1) },
        status: { in: ["PAID", "PARTIALLY_PAID"] },
      },
      select: { issueDate: true, amountPaid: true },
    });

    const expenses = await prisma.expense.findMany({
      where: {
        organizationId: orgId,
        date: { gte: new Date(targetYear, 0, 1), lt: new Date(targetYear + 1, 0, 1) },
        status: { in: ["approved", "paid"] },
      },
      select: { date: true, amount: true },
    });

    const data = Array.from({ length: 12 }, (_, i) => ({
      name: new Date(targetYear, i, 1).toLocaleString("default", { month: "short" }),
      revenue: 0,
      expenses: 0,
      profit: 0,
    }));

    for (const inv of invoices) {
      data[inv.issueDate.getMonth()].revenue += inv.amountPaid?.toNumber() ?? 0;
    }
    for (const exp of expenses) {
      data[exp.date.getMonth()].expenses += exp.amount?.toNumber() ?? 0;
    }
    for (const d of data) d.profit = d.revenue - d.expenses;

    return { success: true as const, data };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getTopProducts(limit = 5) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const items = await prisma.salesOrderItem.groupBy({
      by: ["productId"],
      where: { salesOrder: { organizationId: dbUser.organizationId } },
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: limit,
    });

    const products = await prisma.product.findMany({
      where: { id: { in: items.map((i) => i.productId) } },
      select: { id: true, name: true },
    });

    return {
      success: true as const,
      data: items.map((item) => ({
        id: item.productId,
        name: products.find((p) => p.id === item.productId)?.name ?? "Unknown",
        quantity: item._sum.quantity ?? 0,
      })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getInventoryAlerts(limit = 5) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const items = await prisma.inventoryItem.findMany({
      where: {
        product: {
          organizationId: dbUser.organizationId,
          status: "ACTIVE",
          isTrackable: true,
        },
      },
      include: {
        product: { select: { name: true, sku: true, reorderPoint: true } },
        warehouse: { select: { name: true } },
      },
      take: limit * 3,
      orderBy: { availableQuantity: "asc" },
    });

    const alerts = items
      .filter((i) => i.availableQuantity <= i.product.reorderPoint)
      .slice(0, limit);

    return {
      success: true as const,
      data: alerts.map((i) => ({
        id: i.id,
        productName: i.product.name,
        sku: i.product.sku,
        quantity: i.availableQuantity,
        reorderPoint: i.product.reorderPoint,
        warehouseName: i.warehouse.name,
      })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

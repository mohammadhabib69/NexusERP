"use server"

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export async function getSalesOrders() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const orders = await prisma.salesOrder.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { orderDate: "desc" },
      include: { customer: { select: { name: true } } },
      take: 100,
    });

    return {
      success: true as const,
      data: orders.map((o) => ({ ...o, customer: o.customer?.name ?? null })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getInvoices() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const invoices = await prisma.invoice.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { issueDate: "desc" },
      include: { customer: { select: { name: true } } },
      take: 100,
    });

    return {
      success: true as const,
      data: invoices.map((i) => ({ ...i, customer: i.customer?.name ?? null })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

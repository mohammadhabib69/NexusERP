"use server"

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export async function getPurchaseOrders() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const orders = await prisma.purchaseOrder.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { orderDate: "desc" },
      include: { supplier: { select: { name: true } } },
      take: 100,
    });

    return {
      success: true as const,
      data: orders.map((o) => ({ ...o, supplier: o.supplier?.name ?? null })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getPurchaseInvoices() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const invoices = await prisma.purchaseInvoice.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { issueDate: "desc" },
      take: 100,
    });

    return { success: true as const, data: invoices };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

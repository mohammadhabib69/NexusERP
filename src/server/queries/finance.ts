"use server"

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export async function getTransactions() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const transactions = await prisma.transaction.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { date: "desc" },
      include: {
        debitAccount: { select: { name: true } },
        creditAccount: { select: { name: true } },
      },
      take: 100,
    });

    return { success: true as const, data: transactions };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getAccounts() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const accounts = await prisma.account.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: [{ type: "asc" }, { code: "asc" }],
    });

    return { success: true as const, data: accounts };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getExpenses() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const expenses = await prisma.expense.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { date: "desc" },
      take: 100,
    });

    return { success: true as const, data: expenses };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

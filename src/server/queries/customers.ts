"use server"

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export async function getCustomers() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const customers = await prisma.customer.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { name: "asc" },
      select: {
        id: true, name: true, type: true, email: true, phone: true,
        city: true, country: true, lifetimeValue: true, isActive: true,
      },
    });

    return { success: true as const, data: customers };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

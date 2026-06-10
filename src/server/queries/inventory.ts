"use server"

import { ProductStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";

export interface ProductListItem {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  status: ProductStatus;
  costPrice: number;
  sellingPrice: number;
  category: string | null;
  inventoryCount: number;
}

export async function getProducts() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const products = await prisma.product.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { name: "asc" },
      select: {
        id: true, sku: true, name: true, description: true, status: true,
        costPrice: true, sellingPrice: true,
        category: { select: { name: true } },
        inventoryItems: { select: { availableQuantity: true } },
      },
    });

    return {
      success: true as const,
      data: products.map((p): ProductListItem => ({
        id: p.id, sku: p.sku, name: p.name, description: p.description, status: p.status,
        costPrice: (p.costPrice as unknown as { toNumber: () => number }).toNumber?.() ?? Number(p.costPrice),
        sellingPrice: (p.sellingPrice as unknown as { toNumber: () => number }).toNumber?.() ?? Number(p.sellingPrice),
        category: p.category?.name ?? null,
        inventoryCount: p.inventoryItems.reduce((sum, i) => sum + i.availableQuantity, 0),
      })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

export async function getWarehouses() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const warehouses = await prisma.warehouse.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { name: "asc" },
    });

    return { success: true as const, data: warehouses };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) return NextResponse.json({ success: false, error: "No organization" }, { status: 404 });

    const customers = await prisma.customer.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: { name: "asc" },
      select: {
        id: true, name: true, type: true, email: true, phone: true,
        city: true, country: true, lifetimeValue: true, isActive: true,
      },
    });

    return NextResponse.json({ success: true, data: customers });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Error" },
      { status: 500 }
    );
  }
}
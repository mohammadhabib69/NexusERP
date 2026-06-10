"use server"

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ActionError } from "@/types/safe-actions";
import { EmployeeStatus } from "@prisma/client";

export interface EmployeeListItem {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  status: EmployeeStatus;
  hireDate: Date;
  department: string | null;
}

export async function getEmployees() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new ActionError("Unauthorized", "AUTH_ERROR", 401);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { organizationId: true } });
    if (!dbUser?.organizationId) throw new ActionError("No organization", "NOT_FOUND", 404);

    const employees = await prisma.employee.findMany({
      where: { organizationId: dbUser.organizationId },
      orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
      select: {
        id: true, employeeCode: true, firstName: true, lastName: true, email: true,
        jobTitle: true, status: true, hireDate: true,
        department: { select: { name: true } },
      },
    });

    return {
      success: true as const,
      data: employees.map((e): EmployeeListItem => ({
        ...e,
        department: e.department?.name ?? null,
      })),
    };
  } catch (err) {
    return { success: false as const, error: err instanceof Error ? err.message : "Error", code: "QUERY_ERROR" };
  }
}

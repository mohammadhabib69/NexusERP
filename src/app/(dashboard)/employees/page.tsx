"use client";

import { useQuery } from "@tanstack/react-query";
import { Users, UserPlus } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { getEmployees } from "@/server/queries/employees";
import { formatDate } from "@/lib/utils";
import type { EmployeeListItem } from "@/server/queries/employees";

function StatCard({ title, value, icon: Icon }: { title: string; value: number | string; icon: React.ElementType }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{title}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function EmployeesPage() {
  const { data: result, isLoading } = useQuery({ queryKey: ["employees"], queryFn: getEmployees });
  const employees = result?.data ?? [];

  const columns = [
    {
      accessorKey: "firstName" as const,
      header: "Name",
      cell: ({ row }: { row: { original: EmployeeListItem } }) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
            {row.original.firstName[0]}{row.original.lastName[0]}
          </div>
          <div>
            <p className="font-medium">{row.original.firstName} {row.original.lastName}</p>
            <p className="text-xs text-muted-foreground">{row.original.email}</p>
          </div>
        </div>
      ),
    },
    { accessorKey: "employeeCode" as const, header: "Employee ID" },
    { accessorKey: "jobTitle" as const, header: "Job Title" },
    {
      accessorKey: "department" as const,
      header: "Department",
      cell: ({ row }: { row: { original: EmployeeListItem } }) => row.original.department ?? "—",
    },
    {
      accessorKey: "status" as const,
      header: "Status",
      cell: ({ row }: { row: { original: EmployeeListItem } }) => {
        const status = row.original.status;
        const variant = status === "ACTIVE" ? "default" : status === "ON_LEAVE" ? "secondary" : "destructive";
        return <Badge variant={variant}>{status.replace("_", " ")}</Badge>;
      },
    },
    {
      accessorKey: "hireDate" as const,
      header: "Hire Date",
      cell: ({ row }: { row: { original: EmployeeListItem } }) => formatDate(row.original.hireDate),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Employees" description="Manage your organization's employee records.">
        <Button size="sm" >
          <Link href="/employees/new" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Employee
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total" value={employees.length} icon={Users} />
        <StatCard title="Active" value={employees.filter((e) => e.status === "ACTIVE").length} icon={Users} />
        <StatCard title="On Leave" value={employees.filter((e) => e.status === "ON_LEAVE").length} icon={Users} />
        <StatCard title="Departments" value={new Set(employees.map((e) => e.department).filter(Boolean)).size} icon={Users} />
      </div>

      <DataTable columns={columns} data={employees} emptyMessage="No employees found." />
    </div>
  );
}
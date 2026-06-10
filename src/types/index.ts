import type { LucideIcon } from "lucide-react";

// =============================================================
// Common Types
// =============================================================

export type ApiResponse<T = unknown> =
  | { success: true; data: T; message?: string }
  | { success: false; error: string; code?: string };

export type SortOrder = "asc" | "desc";

export type PaginationParams = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
};

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// =============================================================
// Navigation Types
// =============================================================

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  isActive?: boolean;
  disabled?: boolean;
  items?: NavItem[];
}

export interface SidebarSection {
  title: string;
  items: NavItem[];
}

// =============================================================
// Filter Types
// =============================================================

export interface ColumnFilter {
  id: string;
  value: string | string[];
}

export interface DateRange {
  from: Date;
  to: Date;
}

// =============================================================
// Role & Permission Types
// =============================================================

export interface PermissionCheck {
  module: string;
  action: "read" | "create" | "update" | "delete";
}

export type RoleSlug =
  | "super_admin"
  | "org_admin"
  | "manager"
  | "accountant"
  | "employee";

// =============================================================
// Chart Data Types
// =============================================================

export interface ChartDataPoint {
  name: string;
  value: number;
  label?: string;
}

export interface TimeSeriesPoint {
  date: string;
  revenue: number;
  expenses: number;
  profit: number;
}

// =============================================================
// Dashboard Types
// =============================================================

export interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  totalSales: number;
  totalPurchases: number;
  inventoryValue: number;
  totalCustomers: number;
  totalSuppliers: number;
  totalEmployees: number;
  lowStockCount: number;
  outstandingRevenue: number;
  outstandingPayables: number;
}

export interface RecentActivity {
  id: string;
  type: "sale" | "purchase" | "payment" | "stock" | "employee";
  description: string;
  timestamp: Date;
  amount?: number;
  status?: string;
}

// =============================================================
// AI Insight Types
// =============================================================

export interface AiInsight {
  id: string;
  type: "forecast" | "prediction" | "trend" | "recommendation";
  title: string;
  description: string;
  confidence: number;
  data: unknown;
  createdAt: Date;
}

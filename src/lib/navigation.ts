import {
  LayoutDashboard,
  Users2,
  Package,
  ShoppingCart,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  Bell,
  Building2,
  FileText,
} from "lucide-react";

import type { NavItem, SidebarSection } from "@/types";

export const dashboardNav: SidebarSection[] = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "People",
    items: [
      {
        title: "Employees",
        href: "/employees",
        icon: Users2,
      },
    ],
  },
  {
    title: "Inventory",
    items: [
      {
        title: "Products",
        href: "/inventory",
        icon: Package,
      },
      {
        title: "Purchases",
        href: "/purchases",
        icon: ShoppingCart,
      },
      {
        title: "Sales",
        href: "/sales",
        icon: FileText,
      },
    ],
  },
  {
    title: "Directory",
    items: [
      {
        title: "Customers",
        href: "/customers",
        icon: Users2,
      },
      {
        title: "Suppliers",
        href: "/suppliers",
        icon: Truck,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        title: "Finance",
        href: "/finance",
        icon: Wallet,
      },
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        title: "Notifications",
        href: "/notifications",
        icon: Bell,
      },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];

export function getBreadcrumbLabel(path: string): string {
  const map: Record<string, string> = {
    dashboard: "Dashboard",
    employees: "Employees",
    inventory: "Inventory",
    suppliers: "Suppliers",
    customers: "Customers",
    purchases: "Purchases",
    sales: "Sales",
    finance: "Finance",
    reports: "Reports",
    settings: "Settings",
    notifications: "Notifications",
  };
  return map[path] || path;
}

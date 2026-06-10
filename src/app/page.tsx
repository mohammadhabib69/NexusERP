import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b bg-background/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-4 md:px-8 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">N</span>
            </div>
            <span className="text-lg font-semibold tracking-tight">NexusERP</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Button >
              <Link href="/register" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <section className="py-20 md:py-32 px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-muted px-3 py-1 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Now in open beta
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Modern ERP for{" "}
              <span className="text-primary">growing businesses</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Manage operations, inventory, sales, purchasing, employees, and finance from a single, powerful dashboard.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button >
                <Link href="/register" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80">Start Free Trial</Link>
              </Button>
              <Button >
                <Link href="/login" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg border border-transparent bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground whitespace-nowrap transition-all hover:bg-primary/80">Sign In</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t py-16 px-4 bg-muted/30">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Inventory", desc: "Track stock levels, transfers, and low-stock alerts across all warehouses." },
              { title: "Sales & Invoicing", desc: "Create quotations, sales orders, and professional invoices in seconds." },
              { title: "Finance & Reporting", desc: "Monitor cash flow, profit & loss, and generate real-time reports." },
            ].map((f) => (
              <div key={f.title} className="space-y-2">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t py-8 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NexusERP. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

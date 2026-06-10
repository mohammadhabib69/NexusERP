# NexusERP

> A modern, production-ready full-stack ERP SaaS platform for small and medium businesses.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3D6B)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Features

### Core Modules
- **Dashboard** — Executive overview with interactive charts, KPI cards, and real-time alerts
- **Employee Management** — Records, attendance, leave requests, salary, documents
- **Inventory Management** — Products, categories, brands, warehouses, stock tracking, transfers
- **Supplier Management** — Supplier records, purchase history, contact management
- **Customer Management** — Customer records, CRM notes, lifetime value tracking
- **Purchase Management** — Purchase orders, goods received notes, purchase invoices
- **Sales Management** — Quotations, sales orders, invoices, payment tracking
- **Finance & Accounting** — Chart of accounts, journal entries, expense tracking, financial reports
- **Reports** — Sales, purchase, inventory, and financial reports with charts
- **Notifications** — In-app real-time notification system
- **Settings** — Organization, account, and security settings

### Technical Highlights
- **Multi-tenant** architecture with complete data isolation per organization
- **Role-Based Access Control (RBAC)** — 5 default roles with granular permission system
- **Full-text search** across all modules
- **Responsive design** — Mobile, tablet, and desktop optimized
- **Dark/Light mode** with system preference detection
- **Audit logging** — Complete change tracking for all entities
- **AI-ready** architecture for future insights integration

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4, Shadcn UI (Base UI), Radix Primitives |
| Data Fetching | TanStack Query v5, TanStack Table v8 |
| Forms & Validation | React Hook Form v7, Zod v4 |
| Backend | Next.js Server Actions, Route Handlers |
| Database | PostgreSQL, Prisma ORM 5 |
| Auth | Supabase Auth (email + OAuth) |
| Storage | Supabase Storage |
| Realtime | Supabase Realtime |
| Email | Resend |
| Charts | Recharts |
| Deployment | Vercel + Supabase |

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 8+
- PostgreSQL 14+ (local or Supabase hosted)
- Supabase account (for Auth & Storage)

### Environment Setup

Create a `.env.local` file in the root directory:

```env
# Database — PostgreSQL connection string
DATABASE_URL="postgresql://postgres:[PASSWORD]@host:5432/nexuserp?schema=public"

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="NexusERP"

# Email (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxx"

# AI (optional)
OPENAI_API_KEY="sk-xxxx"
```

> **Supabase Connection:** If using Supabase's Session Pooler and your password contains special characters, URL-encode them (e.g., `[@Pass]` → `%5B%40Pass%5D`). Alternatively, use the direct connection string without pooling.

### Installation

```bash
# Install dependencies
pnpm install

# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed demo data (optional)
pnpm run db:seed

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Database Schema

The schema covers **30+ models** with full ERP coverage:

```
Organization (multi-tenant root)
├── User + Role + Permission (RBAC)
├── Branch + Department
├── Employee (+ Attendance, Leave, Salary, Documents)
├── Product + Category + Brand
├── Warehouse + InventoryItem + StockTransfer + StockMovement
├── Supplier + SupplierContact
├── Customer + CustomerContact + CrmNote
├── PurchaseOrder + PurchaseOrderItem + GoodsReceivedNote + PurchaseInvoice
├── SalesOrder + SalesOrderItem + Invoice + Payment
├── Account + Transaction
├── Expense
├── Notification
└── AuditLog + UserActivity
```

---

## User Roles & Permissions

| Role | Access Level |
|---|---|
| **Super Admin** | Full system access (cross-organization) |
| **Org Admin** | Full access within their organization |
| **Manager** | Inventory, sales, purchasing, reports |
| **Accountant** | Finance, invoices, expenses, reporting |
| **Employee** | Limited read access based on module |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Auth pages (login, register, forgot-password, reset-password)
│   ├── (dashboard)/      # Protected dashboard pages
│   │   ├── dashboard/    # Executive dashboard
│   │   ├── employees/    # Employee management
│   │   ├── inventory/    # Products, warehouses, stock
│   │   ├── customers/    # Customer management + CRM
│   │   ├── suppliers/    # Supplier management
│   │   ├── purchases/    # Purchase orders & invoices
│   │   ├── sales/        # Sales orders & invoices
│   │   ├── finance/      # Accounts & transactions
│   │   ├── reports/      # Reporting & analytics
│   │   ├── notifications/ # Notification center
│   │   └── settings/     # Organization & account settings
│   └── api/              # API route handlers
├── components/
│   ├── ui/               # Shadcn UI components (Base UI)
│   ├── layout/           # App shell (Sidebar, Header)
│   ├── dashboard/        # Dashboard-specific components
│   ├── shared/           # Reusable components (DataTable, PageHeader)
│   └── tables/           # Data table configurations
├── lib/
│   ├── prisma.ts         # Prisma client singleton
│   ├── supabase/         # Supabase client + server utilities
│   ├── utils.ts          # Shared utility functions
│   └── navigation.ts     # Navigation config
├── hooks/                # Custom React hooks
├── server/
│   ├── actions/          # Server Actions
│   └── queries/          # Data fetching layer
└── types/                # TypeScript type definitions
```

---

## Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # ESLint check
pnpm typecheck    # TypeScript check
pnpm db:generate  # Generate Prisma Client
pnpm db:migrate   # Run database migrations
pnpm db:push      # Push schema to database (no migration)
pnpm db:seed      # Seed demo data
pnpm db:studio    # Open Prisma Studio
pnpm test         # Run Vitest tests
pnpm test:e2e     # Run Playwright E2E tests
```

---

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---

## Roadmap

- [ ] AI-powered business insights & forecasting
- [ ] Mobile app (React Native / Expo)
- [ ] Advanced inventory barcode/QR scanning
- [ ] Multi-currency support
- [ ] Advanced reporting with custom dashboards
- [ ] E-commerce integrations
- [ ] API tokens for third-party integrations
- [ ] Advanced workflow automation
import { PrismaClient, AccountType } from "@prisma/client";

const prisma = new PrismaClient();

async function seed() {
  console.log("\u{1F331} Seeding database...");

  // Create default system roles
  const roles = [
    {
      name: "Super Admin",
      slug: "super_admin",
      description: "Full system access across all organizations",
      isSystem: true,
      permissions: ["*"],
    },
    {
      name: "Organization Admin",
      slug: "org_admin",
      description: "Full access to their organization",
      isSystem: true,
      permissions: [
        "organization:read", "organization:update",
        "user:read", "user:create", "user:update", "user:delete",
        "employee:read", "employee:create", "employee:update", "employee:delete",
        "product:read", "product:create", "product:update", "product:delete",
        "purchase:read", "purchase:create", "purchase:update",
        "sales:read", "sales:create", "sales:update",
        "finance:read", "finance:create", "finance:update",
        "report:read",
      ],
    },
    {
      name: "Manager",
      slug: "manager",
      description: "Manage inventory, sales, and purchasing",
      isSystem: true,
      permissions: [
        "employee:read",
        "product:read", "product:create", "product:update",
        "purchase:read", "purchase:create", "purchase:update",
        "sales:read", "sales:create", "sales:update",
        "report:read",
        "customer:read", "customer:create", "customer:update",
        "supplier:read", "supplier:create", "supplier:update",
      ],
    },
    {
      name: "Accountant",
      slug: "accountant",
      description: "Finance and invoice access",
      isSystem: true,
      permissions: [
        "finance:read", "finance:create", "finance:update",
        "invoice:read", "invoice:create", "invoice:update",
        "expense:read", "expense:create", "expense:update",
        "report:read",
      ],
    },
    {
      name: "Employee",
      slug: "employee",
      description: "Limited access based on permissions",
      isSystem: true,
      permissions: [
        "employee:read",
        "product:read",
        "customer:read",
      ],
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { slug: role.slug },
      update: {},
      create: role,
    });
  }

  // Create default permissions
  const permSlugs = [
    "organization:read", "organization:update",
    "user:read", "user:create", "user:update", "user:delete",
    "employee:read", "employee:create", "employee:update", "employee:delete",
    "product:read", "product:create", "product:update", "product:delete",
    "purchase:read", "purchase:create", "purchase:update",
    "sales:read", "sales:create", "sales:update",
    "finance:read", "finance:create", "finance:update",
    "report:read",
    "customer:read", "customer:create", "customer:update", "customer:delete",
    "supplier:read", "supplier:create", "supplier:update", "supplier:delete",
    "invoice:read", "invoice:create", "invoice:update", "invoice:delete",
    "expense:read", "expense:create", "expense:update", "expense:delete",
    "notification:read",
    "audit:read",
  ];

  for (const slug of permSlugs) {
    const [module, action] = slug.split(":");
    await prisma.permission.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        name: `${action} ${module}`,
        description: `Permission to ${action} ${module}`,
        module,
      },
    });
  }

  // Create a demo organization only if none exists
  const existingOrg = await prisma.organization.findFirst();
  if (!existingOrg) {
    const org = await prisma.organization.create({
      data: {
        name: "Acme Corporation",
        slug: "acme-corp",
        email: "admin@acme.com",
        phone: "+1-555-0100",
        city: "New York",
        country: "USA",
        currency: "USD",
        timezone: "America/New_York",
        subscriptionStatus: "trial",
      },
    });

    const orgAdminRole = await prisma.role.findUnique({
      where: { slug: "org_admin" },
    });

    if (orgAdminRole) {
      await prisma.user.create({
        data: {
          id: "demo-user-0001",
          email: "demo@nexuserp.com",
          firstName: "Demo",
          lastName: "User",
          status: "ACTIVE",
          emailVerified: true,
          organizationId: org.id,
          roleId: orgAdminRole.id,
        },
      });

      // Seed demo departments
      await prisma.department.createMany({
        data: [
          { name: "Engineering", organizationId: org.id },
          { name: "Sales", organizationId: org.id },
          { name: "Marketing", organizationId: org.id },
          { name: "Finance", organizationId: org.id },
          { name: "Operations", organizationId: org.id },
        ],
      });

      // Seed demo warehouse
      await prisma.warehouse.create({
        data: {
          name: "Main Warehouse",
          city: "New York",
          organizationId: org.id,
        },
      });

      // Seed demo categories
      await prisma.category.createMany({
        data: [
          { name: "Electronics", organizationId: org.id },
          { name: "Office Supplies", organizationId: org.id },
          { name: "Raw Materials", organizationId: org.id },
        ],
      });

      // Seed demo accounts (chart of accounts)
      await prisma.account.createMany({
        data: [
          { code: "1000", name: "Cash", type: AccountType.ASSET, organizationId: org.id, isSystem: true },
          { code: "1100", name: "Accounts Receivable", type: AccountType.ASSET, organizationId: org.id, isSystem: true },
          { code: "1200", name: "Inventory", type: AccountType.ASSET, organizationId: org.id, isSystem: true },
          { code: "2000", name: "Accounts Payable", type: AccountType.LIABILITY, organizationId: org.id, isSystem: true },
          { code: "3000", name: "Equity", type: AccountType.EQUITY, organizationId: org.id, isSystem: true },
          { code: "4000", name: "Sales Revenue", type: AccountType.REVENUE, organizationId: org.id, isSystem: true },
          { code: "5000", name: "Cost of Goods Sold", type: AccountType.EXPENSE, organizationId: org.id, isSystem: true },
          { code: "6000", name: "Operating Expenses", type: AccountType.EXPENSE, organizationId: org.id, isSystem: true },
        ],
      });

      console.log(`✅ Created demo organization: ${org.name}`);
    }
  }

  console.log("✅ Seeding complete.");
}

seed()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

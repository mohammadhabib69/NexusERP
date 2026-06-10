import { z } from "zod";

export const organizationSettingsSchema = z.object({
  name: z.string().min(1, "Organization name is required").max(200),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  taxId: z.string().optional(),
  currency: z.string().min(3).max(3).default("USD"),
  timezone: z.string().default("UTC"),
  fiscalYearStart: z.string().optional(),
});

export type OrganizationSettingsInput = z.infer<
  typeof organizationSettingsSchema
>;

export const branchSchema = z.object({
  name: z.string().min(1, "Branch name is required").max(200),
  code: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  isMain: z.boolean().default(false),
});

export type BranchInput = z.infer<typeof branchSchema>;

export const departmentSchema = z.object({
  name: z.string().min(1, "Department name is required").max(200),
  description: z.string().optional(),
});

export type DepartmentInput = z.infer<typeof departmentSchema>;

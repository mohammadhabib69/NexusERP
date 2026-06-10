import { z } from "zod";
import { CustomerType } from "@prisma/client";

export const customerSchema = z.object({
  name: z.string().min(1, "Name is required").max(300),
  type: z.nativeEnum(CustomerType).default(CustomerType.INDIVIDUAL),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  taxId: z.string().optional(),
  paymentTerms: z.string().optional(),
  creditLimit: z.coerce.number().min(0).optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  tags: z.string().optional(),
  leadSource: z.string().optional(),
});

export type CustomerInput = z.infer<typeof customerSchema>;

export const supplierSchema = z.object({
  name: z.string().min(1, "Name is required").max(300),
  code: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  taxId: z.string().optional(),
  paymentTerms: z.string().optional(),
  creditLimit: z.coerce.number().min(0).optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
});

export type SupplierInput = z.infer<typeof supplierSchema>;

export const crmNoteSchema = z.object({
  content: z.string().min(1, "Note content is required"),
  type: z
    .enum(["general", "call", "meeting", "email", "task"])
    .default("general"),
  followUpDate: z.string().optional().or(z.literal("")),
});

export type CrmNoteInput = z.infer<typeof crmNoteSchema>;

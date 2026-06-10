import { z } from "zod";
import { ProductType, ProductStatus } from "@prisma/client";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  description: z.string().optional(),
  parentId: z.string().optional(),
});

export type CategoryInput = z.infer<typeof categorySchema>;

export const brandSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  description: z.string().optional(),
});

export type BrandInput = z.infer<typeof brandSchema>;

export const productSchema = z.object({
  sku: z.string().min(1, "SKU is required").max(100),
  name: z.string().min(1, "Name is required").max(300),
  description: z.string().optional(),
  type: z.nativeEnum(ProductType).default(ProductType.GOODS),
  status: z.nativeEnum(ProductStatus).default(ProductStatus.ACTIVE),
  unit: z.string().default("piece"),
  costPrice: z.coerce.number().min(0),
  sellingPrice: z.coerce.number().min(0),
  taxRate: z.coerce.number().min(0).max(100).optional(),
  barcode: z.string().optional(),
  weight: z.coerce.number().min(0).optional(),
  imageUrls: z.string().optional(),
  minStockLevel: z.coerce.number().min(0).default(0),
  maxStockLevel: z.coerce.number().min(0).optional(),
  reorderPoint: z.coerce.number().min(0).default(0),
  isTrackable: z.boolean().default(true),
  categoryId: z.string().optional(),
  brandId: z.string().optional(),
  notes: z.string().optional(),
});

export type ProductInput = z.infer<typeof productSchema>;

export const warehouseSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  code: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  branchId: z.string().optional(),
});

export type WarehouseInput = z.infer<typeof warehouseSchema>;

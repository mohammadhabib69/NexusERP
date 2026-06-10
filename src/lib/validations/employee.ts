import { z } from "zod";
import { Gender, EmployeeStatus } from "@prisma/client";

export const employeeSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional().or(z.literal("")),
  gender: z.nativeEnum(Gender).optional(),
  hireDate: z.string().min(1, "Hire date is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  employmentType: z.string().default("full_time"),
  status: z.nativeEnum(EmployeeStatus).default(EmployeeStatus.ACTIVE),
  salary: z.coerce.number().min(0).optional(),
  currency: z.string().default("USD"),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  bankAccount: z.string().optional(),
  bankName: z.string().optional(),
  taxId: z.string().optional(),
  branchId: z.string().optional(),
  departmentId: z.string().optional(),
  managerId: z.string().optional(),
  notes: z.string().optional(),
});

export type EmployeeInput = z.infer<typeof employeeSchema>;

export const attendanceSchema = z.object({
  date: z.string().min(1, "Date is required"),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  status: z.enum(["present", "absent", "late", "half_day"]).default("present"),
  notes: z.string().optional(),
  overtimeHours: z.coerce.number().min(0).optional(),
});

export type AttendanceInput = z.infer<typeof attendanceSchema>;

export const leaveRequestSchema = z.object({
  type: z.string().min(1, "Leave type is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  reason: z.string().optional(),
});

export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>;

export const salaryRecordSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000),
  baseSalary: z.coerce.number().min(0),
  bonus: z.coerce.number().min(0).optional(),
  deductions: z.coerce.number().min(0).optional(),
  overtime: z.coerce.number().min(0).optional(),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
});

export type SalaryRecordInput = z.infer<typeof salaryRecordSchema>;

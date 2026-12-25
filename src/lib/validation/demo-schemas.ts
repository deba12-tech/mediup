import { z } from "zod";

export const medicineFormSchema = z.object({
  name: z.string().trim().min(2, "Medicine name is required."),
  brandName: z.string().trim().max(100),
  genericName: z.string().trim().max(160),
  manufacturer: z.string().trim().min(2, "Manufacturer is required."),
  categoryId: z.string().trim().min(1, "Select a category."),
  strength: z.string().trim().max(60),
  dosageForm: z.string().trim().max(60),
  packSize: z.string().trim().max(60),
  batchNumber: z.string().trim().max(60),
  expiryDate: z.string().trim().max(20),
  mrp: z.coerce.number().min(0, "MRP cannot be negative."),
  ptr: z.union([z.literal(""), z.coerce.number().min(0, "PTR cannot be negative.")]),
  ptc: z.union([z.literal(""), z.coerce.number().min(0, "PTC cannot be negative.")]),
  stockQuantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(0, "Quantity cannot be negative."),
  lowStockThreshold: z.coerce
    .number()
    .int("Threshold must be a whole number.")
    .min(1, "Threshold must be at least 1."),
  description: z.string().trim().max(400),
});

export type MedicineFormValues = z.infer<typeof medicineFormSchema>;

export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, "Category name is required.").max(60),
  description: z.string().trim().max(200),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;

export const pharmacyProfileSchema = z.object({
  firmName: z.string().trim().min(2, "Pharmacy name is required."),
  pharmacyType: z.enum(["retail", "hospital"]),
  phone: z.string().trim().min(6, "Enter a valid phone number."),
  email: z.string().trim().email("Enter a valid email address."),
  addressLine1: z.string().trim().min(3, "Address line 1 is required."),
  addressLine2: z.string().trim().max(160),
  area: z.string().trim().max(100),
  city: z.string().trim().min(2, "City is required."),
  district: z.string().trim().max(100),
  state: z.string().trim().min(2, "State is required."),
  pincode: z.string().trim().min(4, "PIN code is required.").max(12),
  landmark: z.string().trim().max(160),
  operatingHours: z.string().trim().min(2, "Operating hours are required."),
});

export type PharmacyProfileFormValues = z.infer<typeof pharmacyProfileSchema>;

export const licenceFormSchema = z.object({
  licenceNumber: z.string().trim().min(3, "Licence number is required."),
  licenceType: z.string().trim().min(2, "Licence type is required."),
  licenceHolderName: z.string().trim().min(2, "Holder name is required."),
  issuingAuthority: z.string().trim().max(160),
  issueDate: z.string().trim(),
  validUntil: z.string().trim(),
  status: z.enum(["active", "expired", "suspended"]),
});

export type LicenceFormValues = z.infer<typeof licenceFormSchema>;

export const pharmacistFormSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  registrationNumber: z
    .string()
    .trim()
    .min(3, "Registration number is required."),
  councilName: z.string().trim().max(160),
  qualification: z.string().trim().min(2, "Qualification is required."),
  designation: z.string().trim().min(2, "Designation is required."),
  appointedDate: z.string().trim(),
  bio: z.string().trim().max(400),
  isAppointed: z.boolean(),
});

export type PharmacistFormValues = z.infer<typeof pharmacistFormSchema>;

export const stockUpdateFormSchema = z.object({
  method: z.enum([
    "Manual Update",
    "Bulk CSV Import",
    "Scheduled Weekly Review",
    "Quick Stock Adjust",
  ]),
  summary: z.string().trim().min(3, "Enter a brief update summary.").max(300),
});

export type StockUpdateFormValues = z.infer<typeof stockUpdateFormSchema>;


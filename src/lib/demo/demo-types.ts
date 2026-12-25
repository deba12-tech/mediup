export type PharmacyType = "retail" | "hospital";

export type MedicineAvailability =
  | "in_stock"
  | "low_stock"
  | "out_of_stock";

export type LicenceStatus = "active" | "expired" | "suspended";

export interface DemoPharmacyProfile {
  firmName: string;
  pharmacyType: PharmacyType;
  logoDataUrl: string | null;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  area: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  landmark: string;
  operatingHours: string;
  updatedAt: string;
}

export interface DemoLicence {
  id: string;
  licenceNumber: string;
  licenceType: string;
  licenceHolderName: string;
  issuingAuthority: string;
  issueDate: string;
  validUntil: string;
  status: LicenceStatus;
  documentName: string | null;
  documentDataUrl: string | null;
  updatedAt: string;
}

export interface DemoPharmacist {
  id: string;
  fullName: string;
  registrationNumber: string;
  councilName: string;
  qualification: string;
  designation: string;
  appointedDate: string;
  photoUrl: string | null;
  bio: string;
  isAppointed: boolean;
  updatedAt: string;
}

export interface DemoCategory {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface DemoMedicine {
  id: string;
  name: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  categoryId: string;
  strength: string;
  dosageForm: string;
  packSize: string;
  batchNumber: string;
  expiryDate: string;
  mrp: number;
  ptr: number | null;
  ptc: number | null;
  stockQuantity: number;
  lowStockThreshold: number;
  availability: MedicineAvailability;
  description: string;
  updatedAt: string;
}

export interface DemoStockUpdate {
  id: string;
  updatedAt: string;
  medicinesCount: number;
  method: "Manual Update" | "Bulk CSV Import" | "Scheduled Weekly Review" | "Quick Stock Adjust";
  updatedBy: string;
  summary: string;
}

export type ActivityEntity =
  | "medicine"
  | "category"
  | "pharmacy"
  | "licence"
  | "pharmacist"
  | "website"
  | "stock_update"
  | "session"
  | "system";

export interface DemoActivityEntry {
  id: string;
  action: string;
  entity: ActivityEntity;
  target: string;
  user: string;
  timestamp: string;
}

export interface DemoWebsiteSettings {
  showLicenceSection: boolean;
  showPharmacistSection: boolean;
  showStockPreviewSection: boolean;
  showContactSection: boolean;
  showQrSection: boolean;
  showMrpOnPublic: boolean;
  weeklyUpdateNote: string;
  publicDisclosureNote: string;
  enabledLocales: Array<"en" | "hi">;
  defaultLocale: "en" | "hi";
  published: boolean;
  updatedAt: string;
}

export interface DemoStoreState {
  version: number;
  pharmacy: DemoPharmacyProfile;
  licences: DemoLicence[];
  pharmacists: DemoPharmacist[];
  categories: DemoCategory[];
  medicines: DemoMedicine[];
  stockUpdates: DemoStockUpdate[];
  activities: DemoActivityEntry[];
  website: DemoWebsiteSettings;
  latestStockUpdateAt: string;
}

export interface DemoSession {
  email: string;
  name: string;
  role: string;
  signedInAt: string;
}


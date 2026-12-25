export type PharmacyType = "retail" | "hospital";

/**
 * Distinguishes between a backend that is not yet configured,
 * a temporary retrieval failure, and a live configured data source.
 */
export type DataFetchState = "configured" | "not_configured" | "unavailable";

export interface PremisesAddress {
  line1: string;
  line2?: string | null;
  area?: string | null;
  city: string;
  district?: string | null;
  state: string;
  pincode: string;
  landmark?: string | null;
}

export interface PharmacyPublicProfile {
  firmName: string;
  pharmacyType: PharmacyType;
  premisesAddress: PremisesAddress | null;
  phone?: string | null;
  email?: string | null;
  operatingHours?: string | null;
  updatedAt?: string | null;
}

export interface DrugLicenceRecord {
  id: string;
  licenceNumber: string;
  licenceType?: string | null;
  licenceHolderName: string;
  issuingAuthority?: string | null;
  validFrom?: string | null;
  validUntil?: string | null;
  status?: "active" | "expired" | "suspended" | "unspecified";
}

export interface PharmacistRecord {
  id: string;
  fullName: string;
  registrationNumber: string;
  councilName?: string | null;
  qualification?: string | null;
  photoUrl?: string | null;
  photoAlt?: string | null;
  appointedDate?: string | null;
  isActive: boolean;
}

export type StockAvailabilityStatus =
  | "in_stock"
  | "limited"
  | "out_of_stock"
  | "unspecified";

/**
 * Additional pricing fields applicable when the pharmacy operates
 * as a hospital / in-patient pharmacy.
 */
export interface HospitalPricing {
  /** Actual purchase price (Price to Retailer / Hospital). */
  ptr?: number | null;
  /** Actual price charged to the consumer/patient. */
  ptc?: number | null;
  /** Maximum Retail Price context where applicable. */
  mrp?: number | null;
  currency: "INR";
}

export interface MedicineStockItem {
  id: string;
  medicineName: string;
  brandName?: string | null;
  genericName?: string | null;
  manufacturerName?: string | null;
  dosageForm?: string | null;
  strength?: string | null;
  availabilityStatus: StockAvailabilityStatus;
  lastUpdatedAt: string;
  hospitalPricing?: HospitalPricing | null;
}

export interface PublicDisclosurePayload {
  state: DataFetchState;
  pharmacy: PharmacyPublicProfile | null;
  licences: DrugLicenceRecord[];
  pharmacists: PharmacistRecord[];
  stockItems: MedicineStockItem[];
  latestStockUpdateAt: string | null;
  publicUrl: string | null;
}


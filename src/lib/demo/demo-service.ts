import { resetDemoState, saveDemoState } from "./demo-storage";
import type {
  ActivityEntity,
  DemoCategory,
  DemoLicence,
  DemoMedicine,
  DemoPharmacist,
  DemoPharmacyProfile,
  DemoStockUpdate,
  DemoStoreState,
  DemoWebsiteSettings,
  MedicineAvailability,
} from "./demo-types";

function makeId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${randomPart}`;
}

export function deriveAvailabilityFromQuantity(
  stockQuantity: number,
  lowStockThreshold: number
): MedicineAvailability {
  if (stockQuantity <= 0) return "out_of_stock";
  if (stockQuantity <= lowStockThreshold) return "low_stock";
  return "in_stock";
}

function appendActivity(
  state: DemoStoreState,
  action: string,
  entity: ActivityEntity,
  target: string,
  user: string
): DemoStoreState["activities"] {
  return [
    {
      id: makeId("act"),
      action,
      entity,
      target,
      user,
      timestamp: new Date().toISOString(),
    },
    ...state.activities,
  ].slice(0, 100);
}

export function addMedicineRecord(
  state: DemoStoreState,
  input: Omit<DemoMedicine, "id" | "updatedAt" | "availability"> & {
    availability?: MedicineAvailability;
  },
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  const availability =
    input.availability ??
    deriveAvailabilityFromQuantity(input.stockQuantity, input.lowStockThreshold);

  const medicine: DemoMedicine = {
    ...input,
    id: makeId("med"),
    availability,
    updatedAt: now,
  };

  return saveDemoState({
    ...state,
    medicines: [medicine, ...state.medicines],
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      "Added medicine",
      "medicine",
      `${medicine.name}${medicine.brandName ? ` (${medicine.brandName})` : ""}`,
      actor
    ),
  });
}

export function updateMedicineRecord(
  state: DemoStoreState,
  id: string,
  updates: Omit<DemoMedicine, "id" | "updatedAt" | "availability"> & {
    availability?: MedicineAvailability;
  },
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  const availability =
    updates.availability ??
    deriveAvailabilityFromQuantity(
      updates.stockQuantity,
      updates.lowStockThreshold
    );

  const medicines = state.medicines.map((med) =>
    med.id === id ? { ...med, ...updates, availability, updatedAt: now } : med
  );

  return saveDemoState({
    ...state,
    medicines,
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      "Updated medicine",
      "medicine",
      `${updates.name}${updates.brandName ? ` (${updates.brandName})` : ""}`,
      actor
    ),
  });
}

export function quickAdjustStock(
  state: DemoStoreState,
  id: string,
  stockQuantity: number,
  actor: string
): DemoStoreState {
  const existing = state.medicines.find((m) => m.id === id);
  if (!existing) return state;

  const safeQty = Math.max(0, Math.round(stockQuantity));
  const now = new Date().toISOString();
  const availability = deriveAvailabilityFromQuantity(
    safeQty,
    existing.lowStockThreshold
  );

  return saveDemoState({
    ...state,
    medicines: state.medicines.map((m) =>
      m.id === id
        ? { ...m, stockQuantity: safeQty, availability, updatedAt: now }
        : m
    ),
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      `Stock adjusted (${existing.stockQuantity} → ${safeQty})`,
      "medicine",
      existing.name,
      actor
    ),
  });
}

export function deleteMedicineRecord(
  state: DemoStoreState,
  id: string,
  actor: string
): DemoStoreState {
  const target = state.medicines.find((m) => m.id === id);
  if (!target) return state;
  const now = new Date().toISOString();

  return saveDemoState({
    ...state,
    medicines: state.medicines.filter((m) => m.id !== id),
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      "Removed medicine",
      "medicine",
      `${target.name}${target.brandName ? ` (${target.brandName})` : ""}`,
      actor
    ),
  });
}

export function bulkImportMedicines(
  state: DemoStoreState,
  records: Array<Omit<DemoMedicine, "id" | "updatedAt" | "availability">>,
  actor: string
): DemoStoreState {
  if (records.length === 0) return state;
  const now = new Date().toISOString();

  const created: DemoMedicine[] = records.map((rec) => ({
    ...rec,
    id: makeId("med"),
    availability: deriveAvailabilityFromQuantity(
      rec.stockQuantity,
      rec.lowStockThreshold
    ),
    updatedAt: now,
  }));

  const stockUpdate: DemoStockUpdate = {
    id: makeId("upd"),
    updatedAt: now,
    medicinesCount: created.length,
    method: "Bulk CSV Import",
    updatedBy: actor,
    summary: `Imported ${created.length} medicine record(s) from CSV.`,
  };

  return saveDemoState({
    ...state,
    medicines: [...created, ...state.medicines],
    stockUpdates: [stockUpdate, ...state.stockUpdates],
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      "Imported medicines via CSV",
      "stock_update",
      `${created.length} records imported`,
      actor
    ),
  });
}

export function addCategoryRecord(
  state: DemoStoreState,
  input: Pick<DemoCategory, "name" | "description">,
  actor: string
): DemoStoreState {
  const category: DemoCategory = {
    id: makeId("cat"),
    name: input.name.trim(),
    description: input.description.trim(),
    createdAt: new Date().toISOString(),
  };

  return saveDemoState({
    ...state,
    categories: [...state.categories, category],
    activities: appendActivity(
      state,
      "Added category",
      "category",
      category.name,
      actor
    ),
  });
}

export function updateCategoryRecord(
  state: DemoStoreState,
  id: string,
  input: Pick<DemoCategory, "name" | "description">,
  actor: string
): DemoStoreState {
  return saveDemoState({
    ...state,
    categories: state.categories.map((cat) =>
      cat.id === id
        ? { ...cat, name: input.name.trim(), description: input.description.trim() }
        : cat
    ),
    activities: appendActivity(
      state,
      "Updated category",
      "category",
      input.name.trim(),
      actor
    ),
  });
}

export function deleteCategoryRecord(
  state: DemoStoreState,
  id: string,
  actor: string
): DemoStoreState {
  const target = state.categories.find((c) => c.id === id);
  if (!target) return state;

  return saveDemoState({
    ...state,
    categories: state.categories.filter((c) => c.id !== id),
    activities: appendActivity(
      state,
      "Removed category",
      "category",
      target.name,
      actor
    ),
  });
}

export function updatePharmacyProfile(
  state: DemoStoreState,
  updates: Omit<DemoPharmacyProfile, "updatedAt">,
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  return saveDemoState({
    ...state,
    pharmacy: { ...updates, updatedAt: now },
    activities: appendActivity(
      state,
      "Updated pharmacy profile",
      "pharmacy",
      updates.firmName,
      actor
    ),
  });
}

export function upsertLicenceRecord(
  state: DemoStoreState,
  licence: Omit<DemoLicence, "id" | "updatedAt"> & { id?: string },
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  const isEdit = Boolean(licence.id);
  const saved: DemoLicence = {
    ...licence,
    id: licence.id ?? makeId("lic"),
    updatedAt: now,
  };

  const licences = isEdit
    ? state.licences.map((item) => (item.id === saved.id ? saved : item))
    : [saved, ...state.licences];

  return saveDemoState({
    ...state,
    licences,
    activities: appendActivity(
      state,
      isEdit ? "Updated drug licence" : "Added drug licence",
      "licence",
      saved.licenceNumber,
      actor
    ),
  });
}

export function deleteLicenceRecord(
  state: DemoStoreState,
  id: string,
  actor: string
): DemoStoreState {
  const target = state.licences.find((l) => l.id === id);
  if (!target) return state;

  return saveDemoState({
    ...state,
    licences: state.licences.filter((l) => l.id !== id),
    activities: appendActivity(
      state,
      "Removed drug licence",
      "licence",
      target.licenceNumber,
      actor
    ),
  });
}

export function upsertPharmacistRecord(
  state: DemoStoreState,
  pharmacist: Omit<DemoPharmacist, "id" | "updatedAt"> & { id?: string },
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  const isEdit = Boolean(pharmacist.id);
  const saved: DemoPharmacist = {
    ...pharmacist,
    id: pharmacist.id ?? makeId("pharm"),
    updatedAt: now,
  };

  let pharmacists = isEdit
    ? state.pharmacists.map((item) => (item.id === saved.id ? saved : item))
    : [saved, ...state.pharmacists];

  if (saved.isAppointed) {
    pharmacists = pharmacists.map((p) => ({
      ...p,
      isAppointed: p.id === saved.id,
    }));
  }

  return saveDemoState({
    ...state,
    pharmacists,
    activities: appendActivity(
      state,
      isEdit ? "Updated pharmacist profile" : "Added pharmacist profile",
      "pharmacist",
      `${saved.fullName} (${saved.registrationNumber})`,
      actor
    ),
  });
}

export function setAppointedPharmacist(
  state: DemoStoreState,
  id: string,
  actor: string
): DemoStoreState {
  const target = state.pharmacists.find((p) => p.id === id);
  if (!target) return state;

  return saveDemoState({
    ...state,
    pharmacists: state.pharmacists.map((p) => ({
      ...p,
      isAppointed: p.id === id,
    })),
    activities: appendActivity(
      state,
      "Set appointed pharmacist",
      "pharmacist",
      target.fullName,
      actor
    ),
  });
}

export function deletePharmacistRecord(
  state: DemoStoreState,
  id: string,
  actor: string
): DemoStoreState {
  const target = state.pharmacists.find((p) => p.id === id);
  if (!target) return state;
  const remaining = state.pharmacists.filter((p) => p.id !== id);
  if (
    target.isAppointed &&
    remaining.length > 0 &&
    !remaining.some((p) => p.isAppointed)
  ) {
    remaining[0] = { ...remaining[0], isAppointed: true };
  }

  return saveDemoState({
    ...state,
    pharmacists: remaining,
    activities: appendActivity(
      state,
      "Removed pharmacist profile",
      "pharmacist",
      target.fullName,
      actor
    ),
  });
}

export function updateWebsiteSettings(
  state: DemoStoreState,
  updates: Omit<DemoWebsiteSettings, "updatedAt">,
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  return saveDemoState({
    ...state,
    website: { ...updates, updatedAt: now },
    activities: appendActivity(
      state,
      "Updated website settings",
      "website",
      updates.published ? "Public site published" : "Public site paused",
      actor
    ),
  });
}

export function publishStockUpdate(
  state: DemoStoreState,
  summary: string,
  method: DemoStockUpdate["method"],
  actor: string
): DemoStoreState {
  const now = new Date().toISOString();
  const entry: DemoStockUpdate = {
    id: makeId("upd"),
    updatedAt: now,
    medicinesCount: state.medicines.length,
    method,
    updatedBy: actor,
    summary:
      summary.trim() ||
      `Stock register reviewed and published (${state.medicines.length} medicines).`,
  };

  return saveDemoState({
    ...state,
    stockUpdates: [entry, ...state.stockUpdates],
    latestStockUpdateAt: now,
    activities: appendActivity(
      state,
      "Published stock update",
      "stock_update",
      `${state.medicines.length} medicines — ${method}`,
      actor
    ),
  });
}

export function logSessionActivity(
  state: DemoStoreState,
  action: string,
  actor: string
): DemoStoreState {
  return saveDemoState({
    ...state,
    activities: appendActivity(state, action, "session", actor, actor),
  });
}

export function restoreDemoDefaults(): DemoStoreState {
  return resetDemoState();
}


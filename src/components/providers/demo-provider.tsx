"use client";

import * as React from "react";
import {
  addCategoryRecord,
  addMedicineRecord,
  bulkImportMedicines,
  deleteCategoryRecord,
  deleteLicenceRecord,
  deleteMedicineRecord,
  deletePharmacistRecord,
  logSessionActivity,
  publishStockUpdate,
  quickAdjustStock,
  restoreDemoDefaults,
  setAppointedPharmacist,
  updateCategoryRecord,
  updateMedicineRecord,
  updatePharmacyProfile,
  updateWebsiteSettings,
  upsertLicenceRecord,
  upsertPharmacistRecord,
} from "@/lib/demo/demo-service";
import {
  getDemoSession,
  getDemoSessionServerSnapshot,
  signInDemo,
  signOutDemo,
  subscribeDemoSession,
} from "@/lib/demo/demo-session";
import {
  getInitialDemoStateSnapshot,
  loadDemoState,
  subscribeDemoState,
} from "@/lib/demo/demo-storage";
import type {
  DemoCategory,
  DemoLicence,
  DemoMedicine,
  DemoPharmacist,
  DemoPharmacyProfile,
  DemoSession,
  DemoStockUpdate,
  DemoStoreState,
  DemoWebsiteSettings,
  MedicineAvailability,
} from "@/lib/demo/demo-types";

function subscribeHydrated() {
  return () => {};
}

interface DemoContextValue {
  state: DemoStoreState;
  session: DemoSession | null;
  hydrated: boolean;
  signIn: (email: string, password: string) => DemoSession | null;
  signOut: () => void;
  addMedicine: (
    input: Omit<DemoMedicine, "id" | "updatedAt" | "availability"> & {
      availability?: MedicineAvailability;
    }
  ) => void;
  updateMedicine: (
    id: string,
    updates: Omit<DemoMedicine, "id" | "updatedAt" | "availability"> & {
      availability?: MedicineAvailability;
    }
  ) => void;
  adjustStock: (id: string, stockQuantity: number) => void;
  deleteMedicine: (id: string) => void;
  importMedicines: (
    records: Array<Omit<DemoMedicine, "id" | "updatedAt" | "availability">>
  ) => void;
  addCategory: (input: Pick<DemoCategory, "name" | "description">) => void;
  updateCategory: (
    id: string,
    input: Pick<DemoCategory, "name" | "description">
  ) => void;
  deleteCategory: (id: string) => void;
  savePharmacyProfile: (
    updates: Omit<DemoPharmacyProfile, "updatedAt">
  ) => void;
  saveLicence: (
    licence: Omit<DemoLicence, "id" | "updatedAt"> & { id?: string }
  ) => void;
  deleteLicence: (id: string) => void;
  savePharmacist: (
    pharmacist: Omit<DemoPharmacist, "id" | "updatedAt"> & { id?: string }
  ) => void;
  appointPharmacist: (id: string) => void;
  deletePharmacist: (id: string) => void;
  saveWebsiteSettings: (
    updates: Omit<DemoWebsiteSettings, "updatedAt">
  ) => void;
  createStockUpdate: (
    summary: string,
    method: DemoStockUpdate["method"]
  ) => void;
  resetDemoData: () => void;
}

const DemoContext = React.createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const state = React.useSyncExternalStore(
    subscribeDemoState,
    loadDemoState,
    getInitialDemoStateSnapshot
  );

  const session = React.useSyncExternalStore(
    subscribeDemoSession,
    getDemoSession,
    getDemoSessionServerSnapshot
  );

  const hydrated = React.useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  const actor = session?.name ?? "Pharmacy Administrator";

  const value = React.useMemo<DemoContextValue>(
    () => ({
      state,
      session,
      hydrated,
      signIn: (email, password) => {
        const created = signInDemo(email, password);
        if (created) {
          logSessionActivity(loadDemoState(), "Signed in to CRM", created.name);
        }
        return created;
      },
      signOut: () => {
        const current = getDemoSession();
        if (current) {
          logSessionActivity(loadDemoState(), "Signed out of CRM", current.name);
        }
        signOutDemo();
      },
      addMedicine: (input) => {
        addMedicineRecord(loadDemoState(), input, actor);
      },
      updateMedicine: (id, updates) => {
        updateMedicineRecord(loadDemoState(), id, updates, actor);
      },
      adjustStock: (id, stockQuantity) => {
        quickAdjustStock(loadDemoState(), id, stockQuantity, actor);
      },
      deleteMedicine: (id) => {
        deleteMedicineRecord(loadDemoState(), id, actor);
      },
      importMedicines: (records) => {
        bulkImportMedicines(loadDemoState(), records, actor);
      },
      addCategory: (input) => {
        addCategoryRecord(loadDemoState(), input, actor);
      },
      updateCategory: (id, input) => {
        updateCategoryRecord(loadDemoState(), id, input, actor);
      },
      deleteCategory: (id) => {
        deleteCategoryRecord(loadDemoState(), id, actor);
      },
      savePharmacyProfile: (updates) => {
        updatePharmacyProfile(loadDemoState(), updates, actor);
      },
      saveLicence: (licence) => {
        upsertLicenceRecord(loadDemoState(), licence, actor);
      },
      deleteLicence: (id) => {
        deleteLicenceRecord(loadDemoState(), id, actor);
      },
      savePharmacist: (pharmacist) => {
        upsertPharmacistRecord(loadDemoState(), pharmacist, actor);
      },
      appointPharmacist: (id) => {
        setAppointedPharmacist(loadDemoState(), id, actor);
      },
      deletePharmacist: (id) => {
        deletePharmacistRecord(loadDemoState(), id, actor);
      },
      saveWebsiteSettings: (updates) => {
        updateWebsiteSettings(loadDemoState(), updates, actor);
      },
      createStockUpdate: (summary, method) => {
        publishStockUpdate(loadDemoState(), summary, method, actor);
      },
      resetDemoData: () => {
        restoreDemoDefaults();
      },
    }),
    [state, session, hydrated, actor]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = React.useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used within a DemoProvider.");
  }
  return ctx;
}


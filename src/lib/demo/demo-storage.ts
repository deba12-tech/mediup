import { createInitialDemoState } from "./demo-data";
import type { DemoStoreState } from "./demo-types";

export const DEMO_STORE_KEY = "citycare-demo-store-v1";
export const DEMO_STORE_VERSION = 1;

function migrateBuiltInPlaceholderLabels(state: DemoStoreState): DemoStoreState {
  let changed = false;
  const pharmacy = { ...state.pharmacy };
  if (pharmacy.email === "info@citycare-pharmacy.demo") {
    pharmacy.email = "";
    changed = true;
  }
  if (pharmacy.landmark === "Opposite Community Health Centre Gate 2 (Demo Address)") {
    pharmacy.landmark = "Opposite Community Health Centre, Gate 2";
    changed = true;
  }

  const licences = state.licences.map((licence) => {
    if (!licence.id.startsWith("lic-demo-")) return licence;
    const next = { ...licence };
    if (next.licenceType.includes("Sample")) {
      next.licenceType = next.id === "lic-demo-20"
        ? "Form 20 (Retail Drug Licence)"
        : "Form 21 (Schedule C & C1)";
      changed = true;
    }
    if (next.licenceHolderName.endsWith(" (Demo Holder)")) {
      next.licenceHolderName = next.licenceHolderName.replace(" (Demo Holder)", "");
      changed = true;
    }
    if (next.issuingAuthority.includes("Demo Division")) {
      next.issuingAuthority = "Assistant Commissioner (Drugs), Lucknow Division";
      changed = true;
    }
    return next;
  });

  const pharmacists = state.pharmacists.map((person) => {
    if (person.id !== "pharm-demo-1") return person;
    const next = { ...person };
    if (next.councilName.includes("Sample")) {
      next.councilName = "Uttar Pradesh Pharmacy Council";
      changed = true;
    }
    if (next.bio.startsWith("Fictional demonstration")) {
      next.bio = "";
      changed = true;
    }
    return next;
  });

  const activities = state.activities.map((activity) => {
    const next = { ...activity };
    if (next.user === "Demo Pharmacy Administrator") {
      next.user = "Pharmacy Administrator";
      changed = true;
    }
    if (next.action === "Signed in to CRM (demo)") {
      next.action = "Signed in to CRM";
      changed = true;
    }
    if (next.action === "Signed out of CRM (demo)") {
      next.action = "Signed out of CRM";
      changed = true;
    }
    if (next.target === "Form 20 & Form 21 (Demo records)") {
      next.target = "Form 20 & Form 21 records";
      changed = true;
    }
    if (next.target === "CityCare Pharmacy sample installation") {
      next.target = "CityCare Pharmacy setup";
      changed = true;
    }
    return next;
  });

  const stockUpdates = state.stockUpdates.map((update) => {
    if (update.updatedBy !== "Demo Pharmacy Administrator") return update;
    changed = true;
    return { ...update, updatedBy: "Pharmacy Administrator" };
  });

  return changed ? { ...state, pharmacy, licences, pharmacists, activities, stockUpdates } : state;
}

const storeListeners = new Set<() => void>();
const SERVER_INITIAL_STATE: DemoStoreState = createInitialDemoState();
let cachedRaw: string | null = null;
let cachedState: DemoStoreState | null = null;

function notifyStoreListeners() {
  storeListeners.forEach((listener) => listener());
}

export function getInitialDemoStateSnapshot(): DemoStoreState {
  return SERVER_INITIAL_STATE;
}

export function loadDemoState(): DemoStoreState {
  if (typeof window === "undefined") return SERVER_INITIAL_STATE;

  try {
    const raw = window.localStorage.getItem(DEMO_STORE_KEY);
    if (raw === cachedRaw && cachedState) {
      return cachedState;
    }

    if (!raw) {
      const seeded = createInitialDemoState();
      const serialized = JSON.stringify(seeded);
      window.localStorage.setItem(DEMO_STORE_KEY, serialized);
      cachedRaw = serialized;
      cachedState = seeded;
      return seeded;
    }

    const parsed = JSON.parse(raw) as Partial<DemoStoreState>;
    if (
      parsed.version !== DEMO_STORE_VERSION ||
      !parsed.pharmacy ||
      !Array.isArray(parsed.medicines) ||
      !Array.isArray(parsed.categories)
    ) {
      const seeded = createInitialDemoState();
      const serialized = JSON.stringify(seeded);
      window.localStorage.setItem(DEMO_STORE_KEY, serialized);
      cachedRaw = serialized;
      cachedState = seeded;
      return seeded;
    }

    const normalized = migrateBuiltInPlaceholderLabels(parsed as DemoStoreState);
    if (normalized !== parsed) {
      const serialized = JSON.stringify(normalized);
      window.localStorage.setItem(DEMO_STORE_KEY, serialized);
      cachedRaw = serialized;
      cachedState = normalized;
      return normalized;
    }
    cachedRaw = raw;
    cachedState = normalized;
    return cachedState;
  } catch {
    if (!cachedState) {
      cachedState = createInitialDemoState();
    }
    return cachedState;
  }
}

export function saveDemoState(next: DemoStoreState): DemoStoreState {
  if (typeof window === "undefined") return next;
  const serialized = JSON.stringify(next);
  try {
    window.localStorage.setItem(DEMO_STORE_KEY, serialized);
  } catch {
    // Keep in-memory state updated even if quota is reached (e.g., large uploads).
  }
  cachedRaw = serialized;
  cachedState = next;
  notifyStoreListeners();
  return next;
}

export function resetDemoState(): DemoStoreState {
  const seeded = createInitialDemoState();
  return saveDemoState(seeded);
}

export function subscribeDemoState(callback: () => void): () => void {
  storeListeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === DEMO_STORE_KEY) {
      cachedRaw = null;
      cachedState = null;
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    storeListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}


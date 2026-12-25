import type { DemoSession } from "./demo-types";

export const DEMO_SESSION_KEY = "citycare-demo-session-v1";

/**
 * Fixed demonstration credentials (FRONTEND-ONLY — NOT production security).
 */
export const DEMO_CREDENTIALS = {
  email: "admin@citycare.demo",
  password: "CityCare@2026",
  name: "Pharmacy Administrator",
  role: "Owner / Administrator (Demo)",
} as const;

const sessionListeners = new Set<() => void>();
let cachedSessionRaw: string | null = null;
let cachedSessionValue: DemoSession | null = null;

function notifySessionListeners() {
  sessionListeners.forEach((listener) => listener());
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
    if (raw === cachedSessionRaw) {
      return cachedSessionValue;
    }
    cachedSessionRaw = raw;
    if (!raw) {
      cachedSessionValue = null;
      return null;
    }
    const parsed = JSON.parse(raw) as DemoSession;
    if (
      typeof parsed?.email === "string" &&
      typeof parsed?.name === "string" &&
      typeof parsed?.signedInAt === "string"
    ) {
      if (parsed.name === "Demo Pharmacy Administrator") {
        parsed.name = DEMO_CREDENTIALS.name;
        const normalized = JSON.stringify(parsed);
        window.localStorage.setItem(DEMO_SESSION_KEY, normalized);
        cachedSessionRaw = normalized;
      }
      cachedSessionValue = parsed;
      return parsed;
    }
    cachedSessionValue = null;
    return null;
  } catch {
    return null;
  }
}

export function getDemoSessionServerSnapshot(): DemoSession | null {
  return null;
}

export function subscribeDemoSession(callback: () => void): () => void {
  sessionListeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === DEMO_SESSION_KEY) {
      cachedSessionRaw = null;
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    sessionListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

export function signInDemo(email: string, password: string): DemoSession | null {
  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail !== DEMO_CREDENTIALS.email.toLowerCase() ||
    password !== DEMO_CREDENTIALS.password
  ) {
    return null;
  }

  const session: DemoSession = {
    email: DEMO_CREDENTIALS.email,
    name: DEMO_CREDENTIALS.name,
    role: DEMO_CREDENTIALS.role,
    signedInAt: new Date().toISOString(),
  };

  try {
    const raw = JSON.stringify(session);
    window.localStorage.setItem(DEMO_SESSION_KEY, raw);
    cachedSessionRaw = raw;
    cachedSessionValue = session;
  } catch {
    cachedSessionValue = session;
  }

  notifySessionListeners();
  return session;
}

export function signOutDemo(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  } catch {
    // Ignore storage removal errors.
  }
  cachedSessionRaw = null;
  cachedSessionValue = null;
  notifySessionListeners();
}


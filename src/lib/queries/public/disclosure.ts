import type { PublicDisclosurePayload } from "@/types/pharmacy";

function resolveConfiguredSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return null;
  }
}

function hasPublicSupabaseEnv(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

/**
 * Public read-only data boundary for pharmacy disclosure pages.
 *
 * Strictly returns real records only — zero mock or placeholder pharmacy data.
 * Until Supabase schema & RLS read policies are connected, returns an explicit
 * `not_configured` (or `unavailable`) state with empty arrays and null records.
 */
export async function getPublicDisclosureData(): Promise<PublicDisclosurePayload> {
  const publicUrl = resolveConfiguredSiteUrl();

  if (!hasPublicSupabaseEnv()) {
    return {
      state: "not_configured",
      pharmacy: null,
      licences: [],
      pharmacists: [],
      stockItems: [],
      latestStockUpdateAt: null,
      publicUrl,
    };
  }

  // Supabase environment variables are present, but public disclosure tables
  // and RLS read queries have not been provisioned in this phase yet.
  return {
    state: "unavailable",
    pharmacy: null,
    licences: [],
    pharmacists: [],
    stockItems: [],
    latestStockUpdateAt: null,
    publicUrl,
  };
}


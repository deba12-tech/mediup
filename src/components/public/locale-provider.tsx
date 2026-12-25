"use client";

import * as React from "react";
import {
  DEFAULT_LOCALE,
  getLocaleDefinition,
  isActiveLocale,
  LOCALE_STORAGE_KEY,
} from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n";
import type {
  ActiveLocaleCode,
  LocaleDefinition,
  PublicDictionary,
} from "@/types/i18n";

const listeners = new Set<() => void>();
let memoryLocale: ActiveLocaleCode | null = null;

function readClientLocale(): ActiveLocaleCode {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  const urlParam = new URLSearchParams(window.location.search).get("lang");
  if (isActiveLocale(urlParam)) {
    return urlParam;
  }

  if (memoryLocale && isActiveLocale(memoryLocale)) {
    return memoryLocale;
  }

  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isActiveLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  return DEFAULT_LOCALE;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      memoryLocale = isActiveLocale(event.newValue) ? event.newValue : null;
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): ActiveLocaleCode {
  return DEFAULT_LOCALE;
}

function writeClientLocale(next: ActiveLocaleCode) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors.
  }

  try {
    const url = new URL(window.location.href);
    if (next === DEFAULT_LOCALE) {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", next);
    }
    window.history.replaceState({}, "", url.toString());
  } catch {
    // Ignore history API errors.
  }

  listeners.forEach((listener) => listener());
}

interface LocaleContextValue {
  locale: ActiveLocaleCode;
  definition: LocaleDefinition;
  dictionary: PublicDictionary;
  setLocale: (locale: ActiveLocaleCode) => void;
}

const LocaleContext = React.createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(
    subscribe,
    readClientLocale,
    getServerSnapshot
  );

  const definition = React.useMemo(
    () => getLocaleDefinition(locale),
    [locale]
  );

  const dictionary = React.useMemo(() => getDictionary(locale), [locale]);

  React.useEffect(() => {
    document.documentElement.lang = definition.code;
    document.documentElement.dir = definition.dir;
  }, [definition]);

  const setLocale = React.useCallback((next: ActiveLocaleCode) => {
    writeClientLocale(next);
  }, []);

  const value = React.useMemo<LocaleContextValue>(
    () => ({ locale, definition, dictionary, setLocale }),
    [locale, definition, dictionary, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = React.useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider.");
  }
  return ctx;
}


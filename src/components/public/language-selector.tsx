"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import {
  ACTIVE_LOCALES,
  isActiveLocale,
} from "@/lib/i18n/locales";

interface LanguageSelectorProps {
  compact?: boolean;
}

export function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  const { locale, dictionary, setLocale } = useLocale();
  return (
    <div className="inline-flex shrink-0 items-center gap-1.5">
      {!compact && (
        <Globe
          className="hidden size-4 text-muted-foreground sm:block"
          aria-hidden="true"
        />
      )}
      <label htmlFor={compact ? "lang-select-mobile" : "lang-select-desktop"} className="sr-only">
        {dictionary.common.selectLanguage}
      </label>
      <select
        id={compact ? "lang-select-mobile" : "lang-select-desktop"}
        value={locale}
        onChange={(event) => {
          const next = event.target.value;
          if (isActiveLocale(next)) {
            setLocale(next);
          }
        }}
        title={dictionary.common.selectLanguage}
        aria-label={dictionary.common.selectLanguage}
        className="h-(--control-h-sm) max-w-[130px] cursor-pointer rounded-md border border-input bg-surface px-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25 sm:h-(--control-h) sm:max-w-[160px] sm:px-2.5 sm:text-sm"
      >
        {ACTIVE_LOCALES.map((entry) => (
          <option key={entry.code} value={entry.code}>
            {entry.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}


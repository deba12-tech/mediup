"use client";

import { useLocale } from "@/components/public/locale-provider";

export function SkipToContent() {
  const { dictionary } = useLocale();
  return (
    <a
      href="#main-content"
      className="sr-only fixed top-3 left-3 z-50 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-sm)] focus:not-sr-only"
    >
      {dictionary.common.skipToContent}
    </a>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { LanguageSelector } from "@/components/public/language-selector";
import { CRM_LABELS } from "@/lib/i18n/crm-labels";
import { siteConfig } from "@/config/site";

export default function AdminAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useLocale();
  const labels = CRM_LABELS[locale].login;
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={siteConfig.routes.home}
          className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {labels.backToSite}
        </Link>
        <LanguageSelector compact />
      </header>

      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6"
      >
        {children}
      </main>

      <footer className="shrink-0 px-4 py-6 text-center text-xs text-muted-foreground">
        {labels.restricted}
      </footer>
    </div>
  );
}

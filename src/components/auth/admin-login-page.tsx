"use client";

import { ShieldCheck } from "lucide-react";
import { AdminLoginForm } from "@/components/auth/admin-login-form";
import { BrandMark } from "@/components/brand/brand-mark";
import { useLocale } from "@/components/public/locale-provider";
import { CRM_LABELS } from "@/lib/i18n/crm-labels";

export function AdminLoginPage() {
  const { locale } = useLocale();
  const labels = CRM_LABELS[locale].login;

  return (
    <section className="w-full max-w-md bg-surface px-6 py-8 sm:px-9 sm:py-10">
      <div className="mb-8 flex flex-col gap-6">
        <BrandMark subtitle={CRM_LABELS[locale].brandSubtitle} />
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">{labels.title}</h1>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">{labels.description}</p>
        </div>
      </div>
      <AdminLoginForm />
      <p className="mt-6 flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{labels.privateNote}</span>
      </p>
    </section>
  );
}

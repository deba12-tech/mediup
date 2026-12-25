"use client";

import { Building2 } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { StockUpdateTimestamp } from "@/components/public/stock-update-timestamp";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatPremisesAddress } from "@/lib/formatters/address";
import type { PharmacyPublicProfile } from "@/types/pharmacy";

interface PharmacyIdentityProps {
  pharmacy: PharmacyPublicProfile | null;
  latestStockUpdateAt: string | null;
}

export function PharmacyIdentity({
  pharmacy,
  latestStockUpdateAt,
}: PharmacyIdentityProps) {
  const { dictionary } = useLocale();
  const addressLines = formatPremisesAddress(pharmacy?.premisesAddress);
  const typeLabel = pharmacy
    ? pharmacy.pharmacyType === "hospital"
      ? dictionary.pharmacy.hospitalType
      : dictionary.pharmacy.retailType
    : dictionary.common.notProvided;

  return (
    <section
      aria-labelledby="pharmacy-identity-heading"
      className="flex flex-col gap-5 border-b border-border pb-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            {dictionary.overview.summaryLabel}
          </p>
          <h1
            id="pharmacy-identity-heading"
            className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {pharmacy?.firmName ?? dictionary.overview.pageTitle}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {dictionary.overview.pageDescription}
          </p>
        </div>

        <StatusBadge
          tone={pharmacy ? "primary" : "neutral"}
          className="shrink-0 self-start"
        >
          <Building2 className="size-3" aria-hidden="true" />
          {typeLabel}
        </StatusBadge>
      </div>

      <dl className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">
            {dictionary.pharmacy.firmName}
          </dt>
          <dd className="text-sm font-semibold text-foreground">
            {pharmacy?.firmName ?? dictionary.pharmacy.firmNotConfigured}
          </dd>
        </div>

        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">
            {dictionary.pharmacy.pharmacyType}
          </dt>
          <dd className="text-sm font-medium text-foreground">{typeLabel}</dd>
        </div>

        <div className="flex flex-col gap-1 sm:col-span-2 lg:col-span-1">
          <dt className="text-xs font-medium text-muted-foreground">
            {dictionary.pharmacy.premisesAddress}
          </dt>
          <dd className="text-sm leading-snug text-foreground">
            {addressLines.length > 0 ? (
              addressLines.join(", ")
            ) : (
              <span className="text-muted-foreground">
                {dictionary.pharmacy.noAddressRecorded}
              </span>
            )}
          </dd>
        </div>
      </dl>

      <StockUpdateTimestamp latestStockUpdateAt={latestStockUpdateAt} />
    </section>
  );
}


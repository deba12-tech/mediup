"use client";

import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatDisplayDate } from "@/lib/i18n";
import { formatPremisesAddress } from "@/lib/formatters/address";
import type { DrugLicenceRecord, PremisesAddress } from "@/types/pharmacy";

interface LicenceDisclosureProps {
  licences: DrugLicenceRecord[];
  premisesAddress: PremisesAddress | null;
  showFullLink?: boolean;
  headingLevel?: "h1" | "h2";
}

function getStatusMeta(status: DrugLicenceRecord["status"]): {
  tone: StatusTone;
  key: "statusActive" | "statusExpired" | "statusSuspended" | "statusUnspecified";
} {
  switch (status) {
    case "active":
      return { tone: "success", key: "statusActive" };
    case "expired":
      return { tone: "danger", key: "statusExpired" };
    case "suspended":
      return { tone: "warning", key: "statusSuspended" };
    default:
      return { tone: "neutral", key: "statusUnspecified" };
  }
}

export function LicenceDisclosure({
  licences,
  premisesAddress,
  showFullLink = false,
  headingLevel = "h2",
}: LicenceDisclosureProps) {
  const { locale, dictionary } = useLocale();
  const HeadingTag = headingLevel;
  const addressLines = formatPremisesAddress(premisesAddress);

  return (
    <section
      aria-labelledby="licence-disclosure-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <HeadingTag
          id="licence-disclosure-heading"
          className={
            headingLevel === "h1"
              ? "font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              : "font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          }
        >
          {headingLevel === "h1"
            ? dictionary.licence.pageTitle
            : dictionary.licence.sectionHeading}
        </HeadingTag>

        {showFullLink && (
          <Button
            variant="link"
            size="sm"
            className="w-fit px-0"
            nativeButton={false}
            render={<Link href={siteConfig.routes.licence} />}
          >
            {dictionary.licence.viewDetails}
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        )}
      </div>

      {licences.length === 0 ? (
        <EmptyState
          icon={FileCheck2}
          title={dictionary.licence.emptyTitle}
          description={dictionary.licence.emptyBody}
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {licences.map((licence, index) => {
            const statusMeta = getStatusMeta(licence.status);
            const validFrom = formatDisplayDate(licence.validFrom, locale);
            const validUntil = formatDisplayDate(licence.validUntil, locale);

            return (
              <div
                key={licence.id}
                className={
                  index > 0 ? "border-t border-border p-4 sm:p-5" : "p-4 sm:p-5"
                }
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-muted-foreground">
                      {dictionary.licence.licenceNumber}
                    </span>
                    <span className="font-mono text-base font-semibold tracking-tight text-foreground break-all">
                      {licence.licenceNumber}
                    </span>
                  </div>
                  <StatusBadge tone={statusMeta.tone} dot>
                    {dictionary.licence[statusMeta.key]}
                  </StatusBadge>
                </div>

                <dl className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.licence.holderName}
                    </dt>
                    <dd className="text-sm font-medium text-foreground">
                      {licence.licenceHolderName}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.licence.licenceType}
                    </dt>
                    <dd className="text-sm text-foreground">
                      {licence.licenceType ?? dictionary.common.notProvided}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.licence.issuingAuthority}
                    </dt>
                    <dd className="text-sm text-foreground">
                      {licence.issuingAuthority ?? dictionary.common.notProvided}
                    </dd>
                  </div>

                  {(validFrom || validUntil) && (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {dictionary.licence.validity}
                      </dt>
                      <dd className="text-sm tabular-nums text-foreground">
                        {[
                          validFrom
                            ? `${dictionary.licence.validFrom}: ${validFrom}`
                            : null,
                          validUntil
                            ? `${dictionary.licence.validUntil}: ${validUntil}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </dd>
                    </div>
                  )}

                  <div className="flex flex-col gap-0.5 sm:col-span-2">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.pharmacy.premisesAddress}
                    </dt>
                    <dd className="text-sm text-foreground">
                      {addressLines.length > 0
                        ? addressLines.join(", ")
                        : dictionary.pharmacy.noAddressRecorded}
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}


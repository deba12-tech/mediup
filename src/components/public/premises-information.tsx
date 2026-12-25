"use client";

import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CounterQrCard } from "@/components/public/counter-qr-card";
import { useLocale } from "@/components/public/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatPremisesAddress } from "@/lib/formatters/address";
import type { PharmacyPublicProfile } from "@/types/pharmacy";

interface PremisesInformationProps {
  pharmacy: PharmacyPublicProfile | null;
  publicUrl: string | null;
  showQr?: boolean;
  showFullLink?: boolean;
  headingLevel?: "h1" | "h2";
}

export function PremisesInformation({
  pharmacy,
  publicUrl,
  showQr = false,
  showFullLink = false,
  headingLevel = "h2",
}: PremisesInformationProps) {
  const { dictionary } = useLocale();
  const HeadingTag = headingLevel;
  const addressLines = formatPremisesAddress(pharmacy?.premisesAddress);
  const hasAnyContact = Boolean(
    addressLines.length > 0 ||
      pharmacy?.phone ||
      pharmacy?.email ||
      pharmacy?.operatingHours
  );

  return (
    <section
      aria-labelledby="premises-information-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <HeadingTag
          id="premises-information-heading"
          className={
            headingLevel === "h1"
              ? "font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              : "font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          }
        >
          {headingLevel === "h1"
            ? dictionary.contact.pageTitle
            : dictionary.contact.sectionHeading}
        </HeadingTag>

        {showFullLink && (
          <Button
            variant="link"
            size="sm"
            className="w-fit px-0"
            nativeButton={false}
            render={<Link href={siteConfig.routes.contact} />}
          >
            {dictionary.contact.viewDetails}
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        )}
      </div>

      {!hasAnyContact ? (
        <EmptyState
          icon={MapPin}
          title={dictionary.contact.emptyTitle}
          description={dictionary.contact.emptyBody}
        />
      ) : (
        <dl className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2 sm:p-5">
          <div className="flex items-start gap-3 sm:col-span-2">
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs font-medium text-muted-foreground">
                {dictionary.contact.addressLabel}
              </dt>
              <dd className="text-sm leading-relaxed text-foreground">
                {addressLines.length > 0
                  ? addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))
                  : dictionary.common.notProvided}
              </dd>
            </div>
          </div>

          {pharmacy?.phone && (
            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  {dictionary.contact.phoneLabel}
                </dt>
                <dd className="text-sm tabular-nums text-foreground">
                  <a
                    href={`tel:${pharmacy.phone}`}
                    className="hover:text-primary hover:underline"
                  >
                    {pharmacy.phone}
                  </a>
                </dd>
              </div>
            </div>
          )}

          {pharmacy?.email && (
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  {dictionary.contact.emailLabel}
                </dt>
                <dd className="text-sm text-foreground break-all">
                  <a
                    href={`mailto:${pharmacy.email}`}
                    className="hover:text-primary hover:underline"
                  >
                    {pharmacy.email}
                  </a>
                </dd>
              </div>
            </div>
          )}

          {pharmacy?.operatingHours && (
            <div className="flex items-start gap-3 sm:col-span-2">
              <Clock
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  {dictionary.contact.hoursLabel}
                </dt>
                <dd className="text-sm whitespace-pre-line text-foreground">
                  {pharmacy.operatingHours}
                </dd>
              </div>
            </div>
          )}
        </dl>
      )}

      {showQr && <CounterQrCard publicUrl={publicUrl} />}
    </section>
  );
}


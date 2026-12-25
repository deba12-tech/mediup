"use client";

import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatDisplayDate } from "@/lib/i18n";
import type { PharmacistRecord } from "@/types/pharmacy";

interface PharmacistProfileProps {
  pharmacists: PharmacistRecord[];
  showFullLink?: boolean;
  headingLevel?: "h1" | "h2";
}

export function PharmacistProfile({
  pharmacists,
  showFullLink = false,
  headingLevel = "h2",
}: PharmacistProfileProps) {
  const { locale, dictionary } = useLocale();
  const HeadingTag = headingLevel;

  return (
    <section
      aria-labelledby="pharmacist-profile-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <HeadingTag
          id="pharmacist-profile-heading"
          className={
            headingLevel === "h1"
              ? "font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              : "font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          }
        >
          {headingLevel === "h1"
            ? dictionary.pharmacist.pageTitle
            : dictionary.pharmacist.sectionHeading}
        </HeadingTag>

        {showFullLink && (
          <Button
            variant="link"
            size="sm"
            className="w-fit px-0"
            nativeButton={false}
            render={<Link href={siteConfig.routes.pharmacist} />}
          >
            {dictionary.pharmacist.viewDetails}
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        )}
      </div>

      {pharmacists.length === 0 ? (
        <EmptyState
          icon={UserRound}
          title={dictionary.pharmacist.emptyTitle}
          description={dictionary.pharmacist.emptyBody}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {pharmacists.map((pharmacist) => {
            const appointedDate = formatDisplayDate(
              pharmacist.appointedDate,
              locale
            );

            return (
              <div
                key={pharmacist.id}
                className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-start sm:p-5"
              >
                <div className="flex size-28 shrink-0 flex-col items-center justify-center overflow-hidden rounded-md border border-border bg-background text-center sm:size-32">
                  {pharmacist.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pharmacist.photoUrl}
                      alt={
                        pharmacist.photoAlt ??
                        `${pharmacist.fullName} — ${dictionary.pharmacist.photoLabel}`
                      }
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 px-2 text-muted-foreground">
                      <UserRound className="size-7" aria-hidden="true" />
                      <span className="text-[11px] leading-tight">
                        {dictionary.pharmacist.photoMissing}
                      </span>
                    </div>
                  )}
                </div>

                <dl className="grid min-w-0 flex-1 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-0.5 sm:col-span-2">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.pharmacist.fullName}
                    </dt>
                    <dd className="font-heading text-lg font-semibold text-foreground">
                      {pharmacist.fullName}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.pharmacist.registrationNumber}
                    </dt>
                    <dd className="font-mono text-sm font-semibold text-foreground break-all">
                      {pharmacist.registrationNumber}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {dictionary.pharmacist.councilName}
                    </dt>
                    <dd className="text-sm text-foreground">
                      {pharmacist.councilName ?? dictionary.common.notProvided}
                    </dd>
                  </div>

                  {pharmacist.qualification && (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {dictionary.pharmacist.qualification}
                      </dt>
                      <dd className="text-sm text-foreground">
                        {pharmacist.qualification}
                      </dd>
                    </div>
                  )}

                  {appointedDate && (
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {dictionary.pharmacist.appointedDate}
                      </dt>
                      <dd className="text-sm tabular-nums text-foreground">
                        {appointedDate}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}


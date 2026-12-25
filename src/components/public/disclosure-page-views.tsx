"use client";

import { DataStateNotice } from "@/components/public/data-state-notice";
import { LicenceDisclosure } from "@/components/public/licence-disclosure";
import { useLocale } from "@/components/public/locale-provider";
import { PharmacistProfile } from "@/components/public/pharmacist-profile";
import { PremisesInformation } from "@/components/public/premises-information";
import type { PublicDisclosurePayload } from "@/types/pharmacy";

export function LicencePageView({ data }: { data: PublicDisclosurePayload }) {
  const { dictionary } = useLocale();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          {dictionary.overview.summaryLabel}
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {dictionary.licence.pageDescription}
        </p>
      </div>
      <DataStateNotice state={data.state} />
      <LicenceDisclosure
        licences={data.licences}
        premisesAddress={data.pharmacy?.premisesAddress ?? null}
        headingLevel="h1"
      />
    </div>
  );
}

export function PharmacistPageView({
  data,
}: {
  data: PublicDisclosurePayload;
}) {
  const { dictionary } = useLocale();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          {dictionary.overview.summaryLabel}
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {dictionary.pharmacist.pageDescription}
        </p>
      </div>
      <DataStateNotice state={data.state} />
      <PharmacistProfile pharmacists={data.pharmacists} headingLevel="h1" />
    </div>
  );
}

export function ContactPageView({ data }: { data: PublicDisclosurePayload }) {
  const { dictionary } = useLocale();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          {dictionary.overview.summaryLabel}
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {dictionary.contact.pageDescription}
        </p>
      </div>
      <DataStateNotice state={data.state} />
      <PremisesInformation
        pharmacy={data.pharmacy}
        publicUrl={data.publicUrl}
        showQr
        headingLevel="h1"
      />
    </div>
  );
}


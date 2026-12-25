"use client";

import { DataStateNotice } from "@/components/public/data-state-notice";
import { LicenceDisclosure } from "@/components/public/licence-disclosure";
import { useLocale } from "@/components/public/locale-provider";
import { MedicineStockPreview } from "@/components/public/medicine-stock-preview";
import { PharmacistProfile } from "@/components/public/pharmacist-profile";
import { PharmacyIdentity } from "@/components/public/pharmacy-identity";
import { PremisesInformation } from "@/components/public/premises-information";
import { Separator } from "@/components/ui/separator";
import type { PublicDisclosurePayload } from "@/types/pharmacy";

interface PublicDisclosureOverviewProps {
  data: PublicDisclosurePayload;
}

export function PublicDisclosureOverview({
  data,
}: PublicDisclosureOverviewProps) {
  const { dictionary } = useLocale();

  return (
    <div className="flex flex-col gap-8">
      <DataStateNotice state={data.state} />

      <PharmacyIdentity
        pharmacy={data.pharmacy}
        latestStockUpdateAt={data.latestStockUpdateAt}
      />

      <LicenceDisclosure
        licences={data.licences}
        premisesAddress={data.pharmacy?.premisesAddress ?? null}
        showFullLink
      />

      <Separator />

      <PharmacistProfile pharmacists={data.pharmacists} showFullLink />

      <Separator />

      <MedicineStockPreview
        items={data.stockItems}
        pharmacyType={data.pharmacy?.pharmacyType ?? null}
        latestStockUpdateAt={data.latestStockUpdateAt}
      />

      <Separator />

      <PremisesInformation
        pharmacy={data.pharmacy}
        publicUrl={data.publicUrl}
        showFullLink
        showQr
      />

      <p className="border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        {dictionary.overview.identifierHint} {dictionary.overview.disclosureNote}
      </p>
    </div>
  );
}


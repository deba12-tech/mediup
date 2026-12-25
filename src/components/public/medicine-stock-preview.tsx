"use client";

import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatDisplayDate, formatMessage } from "@/lib/i18n";
import type {
  MedicineStockItem,
  PharmacyType,
  StockAvailabilityStatus,
} from "@/types/pharmacy";

interface MedicineStockPreviewProps {
  items: MedicineStockItem[];
  pharmacyType: PharmacyType | null;
  latestStockUpdateAt: string | null;
}

function getAvailabilityMeta(status: StockAvailabilityStatus): {
  tone: StatusTone;
  key:
    | "statusInStock"
    | "statusLimited"
    | "statusOutOfStock"
    | "statusUnspecified";
} {
  switch (status) {
    case "in_stock":
      return { tone: "success", key: "statusInStock" };
    case "limited":
      return { tone: "warning", key: "statusLimited" };
    case "out_of_stock":
      return { tone: "danger", key: "statusOutOfStock" };
    default:
      return { tone: "neutral", key: "statusUnspecified" };
  }
}

export function MedicineStockPreview({
  items,
  pharmacyType,
  latestStockUpdateAt,
}: MedicineStockPreviewProps) {
  const { locale, dictionary } = useLocale();
  const previewItems = items.slice(0, 5);
  const formattedUpdate = formatDisplayDate(latestStockUpdateAt, locale);

  return (
    <section
      aria-labelledby="stock-preview-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2
            id="stock-preview-heading"
            className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          >
            {dictionary.stock.summaryTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {dictionary.stock.weeklyNotice}
          </p>
        </div>

        <Button
          nativeButton={false}
          className="w-fit shrink-0"
          render={<Link href={siteConfig.routes.stock} />}
        >
          {dictionary.stock.viewFullRegister}
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Package}
          title={dictionary.stock.emptyTitle}
          description={dictionary.overview.stockPreviewEmpty}
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background px-4 py-2.5 text-xs text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">
              {formatMessage(dictionary.stock.recordsCount, {
                count: items.length,
              })}
            </span>
            {formattedUpdate && (
              <span className="tabular-nums">
                {dictionary.common.lastUpdated}: {formattedUpdate}
              </span>
            )}
          </div>

          <ul className="divide-y divide-border">
            {previewItems.map((item) => {
              const meta = getAvailabilityMeta(item.availabilityStatus);
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {item.medicineName}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {[item.brandName, item.genericName, item.manufacturerName]
                        .filter(Boolean)
                        .join(" · ") || dictionary.common.notProvided}
                    </p>
                  </div>
                  <StatusBadge tone={meta.tone} dot className="self-start sm:self-auto">
                    {dictionary.stock[meta.key]}
                  </StatusBadge>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-border bg-background px-4 py-2.5 text-xs text-muted-foreground">
            {pharmacyType === "hospital"
              ? dictionary.stock.hospitalPricingNotice
              : dictionary.overview.stockPreviewNote}
          </div>
        </div>
      )}
    </section>
  );
}


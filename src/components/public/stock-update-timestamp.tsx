"use client";

import { CalendarClock } from "lucide-react";
import { cn } from "cn";
import { useLocale } from "@/components/public/locale-provider";
import { formatDisplayDate } from "@/lib/i18n";

interface StockUpdateTimestampProps {
  latestStockUpdateAt: string | null;
  className?: string;
}

export function StockUpdateTimestamp({
  latestStockUpdateAt,
  className,
}: StockUpdateTimestampProps) {
  const { locale, dictionary } = useLocale();
  const formatted = formatDisplayDate(latestStockUpdateAt, locale, true);

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#dbe4fb] bg-cobalt-soft px-4 py-3 text-sm",
        className
      )}
    >
      <CalendarClock
        className="size-4 shrink-0 text-cobalt"
        aria-hidden="true"
      />
      <span className="font-medium text-foreground">
        {dictionary.pharmacy.latestStockDate}:
      </span>
      <span
        className={cn(
          "tabular-nums",
          formatted ? "font-semibold text-foreground" : "text-muted-foreground"
        )}
      >
        {formatted ?? dictionary.pharmacy.noStockDate}
      </span>
    </div>
  );
}



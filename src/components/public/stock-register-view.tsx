"use client";

import * as React from "react";
import { Info, Package, Search, X } from "lucide-react";
import { DataStateNotice } from "@/components/public/data-state-notice";
import { useLocale } from "@/components/public/locale-provider";
import { StockUpdateTimestamp } from "@/components/public/stock-update-timestamp";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatDisplayDate,
  formatInrAmount,
  formatMessage,
} from "@/lib/i18n";
import {
  stockAvailabilityFilterSchema,
  stockSearchFilterSchema,
  type StockAvailabilityFilter,
} from "@/lib/validation/stock-filter";
import type {
  DataFetchState,
  MedicineStockItem,
  PharmacyType,
  StockAvailabilityStatus,
} from "@/types/pharmacy";

interface StockRegisterViewProps {
  state: DataFetchState;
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

export function StockRegisterView({
  state,
  items,
  pharmacyType,
  latestStockUpdateAt,
}: StockRegisterViewProps) {
  const { locale, dictionary } = useLocale();
  const isHospital = pharmacyType === "hospital";

  const [query, setQuery] = React.useState("");
  const [availability, setAvailability] =
    React.useState<StockAvailabilityFilter>("all");

  const parsedFilter = React.useMemo(() => {
    const result = stockSearchFilterSchema.safeParse({ query, availability });
    return result.success
      ? result.data
      : { query: "", availability: "all" as const };
  }, [query, availability]);

  const filteredItems = React.useMemo(() => {
    const normalized = parsedFilter.query.trim().toLowerCase();
    return items.filter((item) => {
      if (
        parsedFilter.availability !== "all" &&
        item.availabilityStatus !== parsedFilter.availability
      ) {
        return false;
      }

      if (!normalized) return true;

      const haystack = [
        item.medicineName,
        item.brandName,
        item.genericName,
        item.manufacturerName,
        item.dosageForm,
        item.strength,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [items, parsedFilter]);

  const hasActiveFilters = query.trim().length > 0 || availability !== "all";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          {dictionary.stock.sectionHeading}
        </p>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {dictionary.stock.pageTitle}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {dictionary.stock.pageDescription}
        </p>
      </div>

      <StockUpdateTimestamp latestStockUpdateAt={latestStockUpdateAt} />

      <DataStateNotice state={state} />

      {isHospital && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary-soft px-4 py-3 text-sm text-primary-dark"
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-0.5">
            <p className="font-heading text-sm font-semibold">
              {dictionary.stock.hospitalPricingHeading}
            </p>
            <p className="text-xs leading-relaxed">
              {dictionary.stock.hospitalPricingNotice}
            </p>
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-3.5 sm:flex-row sm:items-end sm:p-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <label
              htmlFor="stock-search-input"
              className="text-xs font-medium text-foreground"
            >
              {dictionary.stock.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="stock-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={dictionary.stock.searchPlaceholder}
                className="pl-9"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 sm:w-52">
            <label
              htmlFor="stock-filter-availability"
              className="text-xs font-medium text-foreground"
            >
              {dictionary.stock.filterLabel}
            </label>
            <select
              id="stock-filter-availability"
              value={availability}
              onChange={(event) => {
                const parsed = stockAvailabilityFilterSchema.safeParse(
                  event.target.value
                );
                if (parsed.success) {
                  setAvailability(parsed.data);
                }
              }}
              className="h-(--control-h) w-full rounded-md border border-input bg-surface px-3 text-sm text-foreground transition-colors hover:border-border-strong focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
            >
              <option value="all">{dictionary.stock.filterAll}</option>
              <option value="in_stock">{dictionary.stock.statusInStock}</option>
              <option value="limited">{dictionary.stock.statusLimited}</option>
              <option value="out_of_stock">
                {dictionary.stock.statusOutOfStock}
              </option>
              <option value="unspecified">
                {dictionary.stock.statusUnspecified}
              </option>
            </select>
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery("");
                setAvailability("all");
              }}
              className="shrink-0"
            >
              <X data-icon="inline-start" aria-hidden="true" />
              {dictionary.stock.clearFilters}
            </Button>
          )}
        </div>
      )}

      {items.length === 0 ? (
        <EmptyState
          icon={Package}
          title={dictionary.stock.emptyTitle}
          description={dictionary.stock.emptyBody}
        />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={Search}
          title={dictionary.stock.noMatchesTitle}
          description={dictionary.stock.noMatchesBody}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setAvailability("all");
              }}
            >
              {dictionary.stock.clearFilters}
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-muted-foreground tabular-nums">
            {formatMessage(dictionary.stock.resultCount, {
              count: filteredItems.length,
              total: items.length,
            })}
          </p>

          {/* Desktop accessible table */}
          <div className="hidden overflow-hidden rounded-lg border border-border bg-surface md:block">
            <Table>
              <TableCaption className="px-3.5 pb-3 text-left">
                {dictionary.stock.tableCaption}
              </TableCaption>
              <TableHeader>
                <TableRow compact className="hover:bg-background">
                  <TableHead>{dictionary.stock.colMedicine}</TableHead>
                  <TableHead>{dictionary.stock.colBrand}</TableHead>
                  <TableHead>{dictionary.stock.colGeneric}</TableHead>
                  <TableHead>{dictionary.stock.colManufacturer}</TableHead>
                  <TableHead>{dictionary.stock.colAvailability}</TableHead>
                  {isHospital && (
                    <>
                      <TableHead numeric>{dictionary.stock.colPtr}</TableHead>
                      <TableHead numeric>{dictionary.stock.colPtc}</TableHead>
                      <TableHead numeric>{dictionary.stock.colMrp}</TableHead>
                    </>
                  )}
                  <TableHead numeric>{dictionary.stock.colUpdated}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => {
                  const meta = getAvailabilityMeta(item.availabilityStatus);
                  const updated =
                    formatDisplayDate(item.lastUpdatedAt, locale) ??
                    dictionary.common.notProvided;
                  const ptr = formatInrAmount(item.hospitalPricing?.ptr, locale);
                  const ptc = formatInrAmount(item.hospitalPricing?.ptc, locale);
                  const mrp = formatInrAmount(item.hospitalPricing?.mrp, locale);

                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.medicineName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.brandName ?? dictionary.common.notProvided}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.genericName ?? dictionary.common.notProvided}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.manufacturerName ?? dictionary.common.notProvided}
                      </TableCell>
                      <TableCell>
                        <StatusBadge tone={meta.tone} dot>
                          {dictionary.stock[meta.key]}
                        </StatusBadge>
                      </TableCell>
                      {isHospital && (
                        <>
                          <TableCell numeric>
                            {ptr ?? dictionary.common.notProvided}
                          </TableCell>
                          <TableCell numeric className="font-medium">
                            {ptc ?? dictionary.common.notProvided}
                          </TableCell>
                          <TableCell numeric className="text-muted-foreground">
                            {mrp ?? dictionary.common.notProvided}
                          </TableCell>
                        </>
                      )}
                      <TableCell numeric className="text-xs text-muted-foreground">
                        {updated}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile compact register rows (320px safe) */}
          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface md:hidden">
            {filteredItems.map((item) => {
              const meta = getAvailabilityMeta(item.availabilityStatus);
              const updated =
                formatDisplayDate(item.lastUpdatedAt, locale) ??
                dictionary.common.notProvided;
              const ptr = formatInrAmount(item.hospitalPricing?.ptr, locale);
              const ptc = formatInrAmount(item.hospitalPricing?.ptc, locale);
              const mrp = formatInrAmount(item.hospitalPricing?.mrp, locale);

              return (
                <li key={item.id} className="flex flex-col gap-2.5 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 text-sm font-semibold text-foreground break-words">
                      {item.medicineName}
                    </p>
                    <StatusBadge tone={meta.tone} dot className="shrink-0">
                      {dictionary.stock[meta.key]}
                    </StatusBadge>
                  </div>

                  <dl className="grid grid-cols-1 gap-1.5 text-xs">
                    {item.brandName && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">
                          {dictionary.stock.colBrand}
                        </dt>
                        <dd className="text-right font-medium text-foreground">
                          {item.brandName}
                        </dd>
                      </div>
                    )}
                    {item.genericName && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">
                          {dictionary.stock.colGeneric}
                        </dt>
                        <dd className="text-right text-foreground">
                          {item.genericName}
                        </dd>
                      </div>
                    )}
                    {item.manufacturerName && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">
                          {dictionary.stock.colManufacturer}
                        </dt>
                        <dd className="text-right text-foreground">
                          {item.manufacturerName}
                        </dd>
                      </div>
                    )}
                    {isHospital && (
                      <>
                        <div className="flex justify-between gap-3 border-t border-border pt-1.5">
                          <dt className="text-muted-foreground">
                            {dictionary.stock.colPtr}
                          </dt>
                          <dd className="tabular-nums text-foreground">
                            {ptr ?? dictionary.common.notProvided}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-muted-foreground">
                            {dictionary.stock.colPtc}
                          </dt>
                          <dd className="font-semibold tabular-nums text-foreground">
                            {ptc ?? dictionary.common.notProvided}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-muted-foreground">
                            {dictionary.stock.colMrp}
                          </dt>
                          <dd className="tabular-nums text-muted-foreground">
                            {mrp ?? dictionary.common.notProvided}
                          </dd>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between gap-3 pt-0.5">
                      <dt className="text-muted-foreground">
                        {dictionary.stock.colUpdated}
                      </dt>
                      <dd className="tabular-nums text-muted-foreground">
                        {updated}
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {dictionary.stock.noOnlineOrderingNote}
      </p>
    </div>
  );
}


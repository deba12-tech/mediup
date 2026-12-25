"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Info, Search, X } from "lucide-react";
import { useDemo } from "@/components/providers/demo-provider";
import { useLocale } from "@/components/public/locale-provider";
import { StockUpdateTimestamp } from "@/components/public/stock-update-timestamp";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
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
import { formatDisplayDate, formatInrAmount, formatMessage } from "@/lib/i18n";
import { localizedCategoryName } from "@/lib/i18n/categories";
import type { MedicineAvailability } from "@/lib/demo/demo-types";

const PAGE_SIZE = 12;

function getAvailabilityBadge(status: MedicineAvailability) {
  if (status === "in_stock") return { tone: "success" as const, key: "statusInStock" as const };
  if (status === "low_stock") return { tone: "warning" as const, key: "statusLimited" as const };
  return { tone: "danger" as const, key: "statusOutOfStock" as const };
}

export function LiveStockRegister() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const { pharmacy, categories, medicines, website } = state;
  const isHospital = pharmacy.pharmacyType === "hospital";

  const [query, setQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const [availabilityFilter, setAvailabilityFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);

  const categoryMap = React.useMemo(
    () => new Map(categories.map((c) => [c.id, localizedCategoryName(c.id, c.name, locale)])),
    [categories, locale]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines.filter((item) => {
      if (categoryFilter !== "all" && item.categoryId !== categoryFilter) {
        return false;
      }
      if (
        availabilityFilter !== "all" &&
        item.availability !== availabilityFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.brandName,
        item.genericName,
        item.manufacturer,
        item.strength,
        categoryMap.get(item.categoryId) ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [medicines, query, categoryFilter, availabilityFilter, categoryMap]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const hasFilters =
    query.trim().length > 0 ||
    categoryFilter !== "all" ||
    availabilityFilter !== "all";

  const clearAll = () => {
    setQuery("");
    setCategoryFilter("all");
    setAvailabilityFilter("all");
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-8 sm:gap-11 motion-safe:animate-fade-up">
      <div className="flex flex-col gap-3 pb-2">
        <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
          {pharmacy.firmName}
        </p>
        <h1 className="max-w-[15ch] font-heading text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[.96] tracking-[-.06em] text-[#17233d]">
          {dictionary.stock.pageTitle}
        </h1>
        <p className="max-w-3xl text-base leading-7 text-[#657187] sm:text-lg sm:leading-8">
          {dictionary.stock.pageDescription}
        </p>
      </div>

      <StockUpdateTimestamp latestStockUpdateAt={state.latestStockUpdateAt} />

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

      {/* Search & filters */}
      <div className="grid grid-cols-1 gap-3 rounded-[1.4rem] border border-[#dfe6f7] bg-[#f2f5ff] p-4 sm:rounded-[1.7rem] sm:p-5 md:grid-cols-12 md:items-end">
        <div className="flex flex-col gap-1.5 md:col-span-5">
          <label
            htmlFor="public-stock-search"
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
              id="public-stock-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder={dictionary.stock.searchPlaceholder}
              className="pl-9"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-3">
          <label
            htmlFor="public-stock-category"
            className="text-xs font-medium text-foreground"
          >
            {dictionary.home.searchCategory}
          </label>
          <select
            id="public-stock-category"
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setPage(1);
            }}
            className="h-(--control-h) w-full rounded-md border border-input bg-surface px-3 text-sm text-foreground hover:border-border-strong focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
          >
            <option value="all">{dictionary.home.allCategories}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {localizedCategoryName(cat.id, cat.name, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-3">
          <label
            htmlFor="public-stock-availability"
            className="text-xs font-medium text-foreground"
          >
            {dictionary.stock.filterLabel}
          </label>
          <select
            id="public-stock-availability"
            value={availabilityFilter}
            onChange={(event) => {
              setAvailabilityFilter(event.target.value);
              setPage(1);
            }}
            className="h-(--control-h) w-full rounded-md border border-input bg-surface px-3 text-sm text-foreground hover:border-border-strong focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
          >
            <option value="all">{dictionary.stock.filterAll}</option>
            <option value="in_stock">{dictionary.stock.statusInStock}</option>
            <option value="low_stock">{dictionary.stock.statusLimited}</option>
            <option value="out_of_stock">
              {dictionary.stock.statusOutOfStock}
            </option>
          </select>
        </div>

        <div className="md:col-span-1">
          {hasFilters && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={clearAll}
              aria-label={dictionary.stock.clearFilters}
              title={dictionary.stock.clearFilters}
              className="w-full md:w-(--control-h)"
            >
              <X aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title={dictionary.stock.noMatchesTitle}
          description={dictionary.stock.noMatchesBody}
          action={
            <Button variant="outline" onClick={clearAll}>
              {dictionary.stock.clearFilters}
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
            <span>
              {formatMessage(dictionary.stock.resultCount, {
                count: pageItems.length,
                total: filtered.length,
              })}
            </span>
            <span>
              {formatMessage(dictionary.home.pageOf, { page: safePage, total: totalPages })}
            </span>
          </div>

          <div className="hidden overflow-hidden rounded-[1.5rem] border border-[#e3e8f2] bg-surface shadow-[0_20px_50px_-42px_rgba(20,35,70,.4)] md:block">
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
                    </>
                  )}
                  {(website.showMrpOnPublic || isHospital) && (
                    <TableHead numeric>{dictionary.stock.colMrp}</TableHead>
                  )}
                  <TableHead numeric>{dictionary.stock.colUpdated}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageItems.map((item) => {
                  const meta = getAvailabilityBadge(item.availability);
                  return (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium text-foreground">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {[categoryMap.get(item.categoryId), item.packSize]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.brandName || "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.genericName || "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.manufacturer}
                      </TableCell>
                      <TableCell>
                        <StatusBadge tone={meta.tone} dot>
                          {dictionary.stock[meta.key]}
                        </StatusBadge>
                      </TableCell>
                      {isHospital && (
                        <>
                          <TableCell numeric>
                            {formatInrAmount(item.ptr, locale) ?? "—"}
                          </TableCell>
                          <TableCell numeric className="font-medium">
                            {formatInrAmount(item.ptc, locale) ?? "—"}
                          </TableCell>
                        </>
                      )}
                      {(website.showMrpOnPublic || isHospital) && (
                        <TableCell numeric>
                          {formatInrAmount(item.mrp, locale) ?? "—"}
                        </TableCell>
                      )}
                      <TableCell numeric className="text-xs text-muted-foreground">
                        {formatDisplayDate(item.updatedAt, locale) ?? "—"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <ul className="divide-y divide-border overflow-hidden rounded-[1.5rem] border border-[#e3e8f2] bg-surface shadow-sm md:hidden">
            {pageItems.map((item) => {
              const meta = getAvailabilityBadge(item.availability);
              return (
                <li key={item.id} className="flex flex-col gap-2.5 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground break-words">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.brandName || categoryMap.get(item.categoryId)}
                      </p>
                    </div>
                    <StatusBadge tone={meta.tone} dot className="shrink-0">
                      {dictionary.stock[meta.key]}
                    </StatusBadge>
                  </div>
                  <dl className="grid grid-cols-1 gap-1 text-xs">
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
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted-foreground">
                        {dictionary.stock.colManufacturer}
                      </dt>
                      <dd className="text-right text-foreground">
                        {item.manufacturer}
                      </dd>
                    </div>
                    {isHospital && (
                      <>
                        <div className="flex justify-between gap-3 border-t border-border pt-1">
                          <dt className="text-muted-foreground">PTR</dt>
                          <dd className="tabular-nums text-foreground">
                            {formatInrAmount(item.ptr, locale) ?? "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-muted-foreground">PTC</dt>
                          <dd className="font-semibold tabular-nums text-foreground">
                            {formatInrAmount(item.ptc, locale) ?? "—"}
                          </dd>
                        </div>
                      </>
                    )}
                    {(website.showMrpOnPublic || isHospital) && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">MRP</dt>
                        <dd className="tabular-nums text-foreground">
                          {formatInrAmount(item.mrp, locale) ?? "—"}
                        </dd>
                      </div>
                    )}
                  </dl>
                </li>
              );
            })}
          </ul>

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft data-icon="inline-start" aria-hidden="true" />
                {dictionary.stock.previousPage}
              </Button>
              <span className="text-xs tabular-nums text-muted-foreground">
                {safePage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                {dictionary.stock.nextPage}
                <ChevronRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {dictionary.stock.noOnlineOrderingNote}
      </p>
    </div>
  );
}



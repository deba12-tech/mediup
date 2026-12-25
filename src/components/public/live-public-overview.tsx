"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import { useDemo } from "@/components/providers/demo-provider";
import { CounterQrCard } from "@/components/public/counter-qr-card";
import { useLocale } from "@/components/public/locale-provider";
import { StatusBadge } from "@/components/shared/status-badge";
import ArrowFillButton from "@/components/ui/arrow-fill-button";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { formatDisplayDate, formatInrAmount, formatMessage } from "@/lib/i18n";
import { localizedCategoryName } from "@/lib/i18n/categories";
import type { MedicineAvailability } from "@/lib/demo/demo-types";

function getAvailabilityBadge(status: MedicineAvailability) {
  if (status === "in_stock") return { tone: "success" as const, key: "statusInStock" as const };
  if (status === "low_stock") return { tone: "warning" as const, key: "statusLimited" as const };
  return { tone: "danger" as const, key: "statusOutOfStock" as const };
}

export function LivePublicOverview() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const { pharmacy, licences, pharmacists, medicines, website } = state;

  const isHospital = pharmacy.pharmacyType === "hospital";
  const appointed =
    pharmacists.find((p) => p.isAppointed) ?? pharmacists[0] ?? null;
  const formattedUpdate = formatDisplayDate(
    state.latestStockUpdateAt,
    locale,
    true
  );
  const categoryMap = new Map(state.categories.map((c) => [c.id, localizedCategoryName(c.id, c.name, locale)]));

  const inStockCount = medicines.filter((m) => m.availability === "in_stock").length;
  const lowStockCount = medicines.filter((m) => m.availability === "low_stock").length;
  const outStockCount = medicines.filter((m) => m.availability === "out_of_stock").length;

  const previewMedicines = medicines.slice(0, 8);
  const fullAddress = [
    pharmacy.addressLine1,
    pharmacy.addressLine2,
    pharmacy.area,
    `${pharmacy.city}${pharmacy.district && pharmacy.district !== pharmacy.city ? `, ${pharmacy.district}` : ""}, ${pharmacy.state} – ${pharmacy.pincode}`,
  ]
    .filter(Boolean)
    .join(", ");

  if (!website.published) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-start gap-4 rounded-lg border border-warning/30 bg-warning-soft p-6 text-warning-foreground">
        <h1 className="font-heading text-xl font-semibold">
          {dictionary.home.pausedTitle}
        </h1>
        <p className="text-sm leading-relaxed">
          {dictionary.home.pausedBody}
        </p>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={siteConfig.routes.adminLogin} />}
        >
          {dictionary.common.staffPortal}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10 lg:gap-16 motion-safe:animate-fade-up">
      {/* Hero pairs a representative pharmacy photograph with the live disclosure identity. */}
      <section
        aria-labelledby="overview-firm-heading"
        className="relative isolate overflow-hidden rounded-[1.6rem] bg-cobalt p-2.5 sm:p-3 lg:p-4 shadow-[0_28px_80px_-48px_rgba(24,55,160,.55)]"
      >
        <div
          className="grid overflow-hidden rounded-[1.2rem] bg-white sm:rounded-[1.5rem] lg:h-[600px] lg:grid-cols-[.45fr_.55fr]"
        >
          <div className="order-2 flex min-w-0 flex-col justify-between px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7 lg:order-1 lg:px-10 lg:py-8 xl:px-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-cobalt text-lg font-bold text-white shadow-sm" aria-hidden="true">+</span>
                <div className="min-w-0">
                  <p className="truncate font-heading text-base font-bold tracking-tight text-foreground sm:text-lg">{pharmacy.firmName}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-muted-foreground"><MapPin className="size-3.5 text-cobalt" aria-hidden="true" />{pharmacy.city}, {pharmacy.state}</p>
                </div>
              </div>
              <h1 id="overview-firm-heading" className="mt-6 max-w-[34ch] font-heading text-[clamp(2.75rem,4.8vw,4.75rem)] font-extrabold leading-[1.08] tracking-[-.04em] text-[#111a2b] sm:mt-8">
                {dictionary.home.headline}
              </h1>
              <p className="mt-4 max-w-[46ch] text-sm leading-6 text-[#5d6677] sm:mt-5">
                {dictionary.home.supportingText}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <ArrowFillButton
                btnText={dictionary.home.stockAction}
                href={siteConfig.routes.stock}
                aria-label={dictionary.home.stockAction}
                bgColor="#2858e8"
                textColor="#ffffff"
                fillBgColor="#ffffff"
                fillTextColor="#2858e8"
                hoverFillBgColor="#edf2ff"
                hoverFillTextColor="#1740bb"
                arrowColor="#2858e8"
                hoverArrowColor="#1740bb"
                className="shadow-[0_12px_26px_-12px_rgba(40,88,232,.65)]"
              />
              <a href={`tel:${pharmacy.phone}`} className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold tabular-nums text-foreground transition-colors hover:text-cobalt focus-visible:outline-cobalt"><Phone className="size-4 text-cobalt" aria-hidden="true"/>{pharmacy.phone}</a>
            </div>
          </div>

          <div className="relative order-1 min-h-[290px] overflow-hidden bg-[#dce5fa] sm:min-h-[380px] lg:order-2 lg:h-[600px]">
            <Image
              src="/images/representative-pharmacy-interior.jpg"
              alt={dictionary.home.imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover object-center transition-transform duration-700 ease-out motion-safe:hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10234f]/80 via-transparent to-[#12214a]/10" aria-hidden="true" />
            <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/65 px-3 py-1.5 text-[11px] font-semibold text-[#25324b] shadow-lg backdrop-blur-xl sm:right-6 sm:top-6">{isHospital ? dictionary.pharmacy.hospitalType : dictionary.pharmacy.retailType}</span>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
              <p className="rounded-xl border border-white/20 bg-[#17233d]/60 px-3 py-2 text-xs font-semibold leading-relaxed text-white shadow-lg backdrop-blur-xl sm:text-sm">{dictionary.home.imageDisclosure}</p>
              <div className="hero-glass-drift shrink-0 rounded-2xl border border-white/65 bg-white/65 p-3.5 shadow-[0_18px_48px_-18px_rgba(10,24,58,.55)] backdrop-blur-2xl sm:p-4">
                <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#69758a]">{dictionary.home.listedCount}</p>
                <p className="mt-0.5 font-heading text-3xl font-extrabold leading-none tracking-tight text-[#17233d] tabular-nums">{medicines.length}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-success-foreground"><span className="relative flex size-2" aria-hidden="true"><span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-50 motion-reduce:animate-none" /><span className="relative inline-flex size-2 rounded-full bg-success" /></span>{inStockCount} {dictionary.stock.statusInStock.toLowerCase()}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

        <section className="grid gap-5 rounded-[1.5rem] bg-cobalt-soft px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:rounded-[2rem] sm:px-7 sm:py-6">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-11 w-1 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold tracking-[.12em] text-cobalt-dark uppercase">{dictionary.pharmacy.latestStockDate}</p>
            <p className="mt-1 font-heading text-xl font-bold tabular-nums sm:text-2xl">{formattedUpdate ?? dictionary.pharmacy.noStockDate}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#59657d]">{dictionary.stock.weeklyNotice}</p>
          </div>
        </div>
        <div className="border-l-2 border-cobalt/25 pl-4 text-sm">
          <p className="text-xs font-semibold text-[#59657d]">{dictionary.home.licensedPremises}</p>
          <p className="mt-1 max-w-sm text-sm font-medium leading-relaxed">{fullAddress}</p>
        </div>
      </section>

      {/* 2. Drug Licence & 3. Appointed Pharmacist — Asymmetric Editorial Split */}
      {(website.showLicenceSection || website.showPharmacistSection) && (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {website.showLicenceSection && (
            <div
              className={
                website.showPharmacistSection
                  ? "flex flex-col gap-4 rounded-[1.5rem] border border-[#e0e7fb] bg-[#f7f9ff] p-5 sm:rounded-[2rem] sm:p-7 lg:col-span-7"
                  : "flex flex-col gap-4 lg:col-span-12"
              }
            >
              <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                <div>
                  <p className="text-xs font-bold tracking-[.12em] text-cobalt uppercase">
                    {dictionary.nav.licence}
                  </p>
                  <h2 className="mt-0.5 font-heading text-2xl font-bold tracking-tight text-[#17233d]">
                    {dictionary.licence.sectionHeading}
                  </h2>
                </div>
                <Link
                  href={siteConfig.routes.licence}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
                >
                  {dictionary.common.viewAll}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              {licences.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {dictionary.licence.emptyTitle}
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-border rounded-2xl border border-[#e0e7fb] bg-surface">
                  {licences.map((lic) => (
                    <div key={lic.id} className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            {lic.id === "lic-demo-20"
                              ? locale === "hi" ? "Form 20 (खुदरा ड्रग लाइसेंस)" : "Form 20 (Retail Drug Licence)"
                              : lic.id === "lic-demo-21"
                                ? locale === "hi" ? "Form 21 (अनुसूची C और C1)" : "Form 21 (Schedule C & C1)"
                                : lic.licenceType}
                          </p>
                          <p className="mt-0.5 font-mono text-base font-semibold text-foreground break-all">
                            {lic.licenceNumber}
                          </p>
                        </div>
                        <StatusBadge
                          tone={
                            lic.status === "active"
                              ? "success"
                              : lic.status === "suspended"
                                ? "warning"
                                : "danger"
                          }
                          dot
                        >
                          {lic.status === "active"
                            ? dictionary.licence.statusActive
                            : lic.status === "suspended"
                              ? dictionary.licence.statusSuspended
                              : dictionary.licence.statusExpired}
                        </StatusBadge>
                      </div>

                      <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-border pt-3 text-xs sm:grid-cols-2">
                        <div>
                          <dt className="text-muted-foreground">
                            {dictionary.licence.holderName}
                          </dt>
                          <dd className="mt-0.5 text-sm font-medium text-foreground">
                            {lic.licenceHolderName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-muted-foreground">
                            {dictionary.licence.validity}
                          </dt>
                          <dd className="mt-0.5 text-sm tabular-nums text-foreground">
                            {lic.issueDate || "—"} → {lic.validUntil || "—"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {website.showPharmacistSection && (
            <div
              className={
                website.showLicenceSection
                  ? "flex flex-col gap-4 rounded-[1.5rem] bg-[#edf2ff] p-5 sm:rounded-[2rem] sm:p-7 lg:col-span-5"
                  : "flex flex-col gap-4 lg:col-span-12"
              }
            >
              <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                <div>
                  <p className="text-xs font-bold tracking-[.12em] text-cobalt uppercase">
                    {dictionary.nav.pharmacist}
                  </p>
                  <h2 className="mt-0.5 font-heading text-2xl font-bold tracking-tight text-[#17233d]">
                    {dictionary.pharmacist.sectionHeading}
                  </h2>
                </div>
                <Link
                  href={siteConfig.routes.pharmacist}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
                >
                  {dictionary.common.viewAll}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              {appointed ? (
                <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-start sm:p-5 lg:flex-col xl:flex-row">
                  <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#e8edfb] sm:size-32">
                    {appointed.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={appointed.photoUrl}
                        alt={appointed.fullName}
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <UserRound
                        className="size-8 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {appointed.fullName}
                      </h3>
                      <p className="text-xs font-medium text-primary">
                        {appointed.designation === "Registered Pharmacist In-Charge"
                          ? dictionary.pharmacist.designationInCharge
                          : appointed.designation}
                      </p>
                    </div>
                    <dl className="flex flex-col gap-1.5 border-t border-border pt-2.5 text-xs">
                      <div>
                        <dt className="text-muted-foreground">
                          {dictionary.pharmacist.registrationNumber}
                        </dt>
                        <dd className="font-mono text-sm font-semibold text-foreground break-all">
                          {appointed.registrationNumber}
                        </dd>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        <div>
                          <dt className="text-muted-foreground">
                            {dictionary.pharmacist.qualification}
                          </dt>
                          <dd className="text-sm font-medium text-foreground">
                            {appointed.qualification}
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {dictionary.pharmacist.emptyTitle}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* 4. Medicine Stock Preview (compact institutional register) */}
      {website.showStockPreviewSection && (
        <section
          aria-labelledby="overview-stock-heading"
          className="flex flex-col gap-5 rounded-[1.5rem] bg-[#193eaf] p-5 text-white shadow-[0_24px_70px_-46px_rgba(20,46,130,.8)] sm:rounded-[2rem] sm:p-8 lg:p-9"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-bold tracking-[.12em] text-white/70 uppercase">
                {dictionary.nav.stock}
              </p>
              <h2
                id="overview-stock-heading"
                className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {dictionary.stock.summaryTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs tabular-nums text-white/75">
                <span>
                  <strong className="text-white">{medicines.length}</strong>{" "}
                  {dictionary.home.listedCount}
                </span>
                <span>
                  <strong className="text-[#b6f0cf]">{inStockCount}</strong>{" "}
                  {dictionary.stock.statusInStock.toLowerCase()}
                </span>
                <span>
                  <strong className="text-[#ffe2a7]">{lowStockCount}</strong>{" "}
                  {dictionary.stock.statusLimited.toLowerCase()}
                </span>
                <span>
                  <strong className="text-[#ffc2c2]">{outStockCount}</strong>{" "}
                  {dictionary.stock.statusOutOfStock.toLowerCase()}
                </span>
              </div>
            </div>

            <Button
              nativeButton={false}
              className="w-fit shrink-0 border-white bg-white text-cobalt-dark hover:bg-cobalt-soft"
              render={<Link href={siteConfig.routes.stock} />}
            >
              {dictionary.stock.viewFullRegister}
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/20 bg-surface text-foreground shadow-[0_22px_60px_-42px_rgba(8,18,52,.7)]">
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-background">
                  <tr>
                    <th className="h-10 px-4 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {dictionary.stock.colMedicine}
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {dictionary.stock.colBrand}
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {dictionary.stock.colGeneric}
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {dictionary.stock.colManufacturer}
                    </th>
                    <th className="h-10 px-4 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {dictionary.stock.colAvailability}
                    </th>
                    {(website.showMrpOnPublic || isHospital) && (
                      <th className="h-10 px-4 text-right text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {isHospital ? "PTC" : "MRP"}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {previewMedicines.map((med) => {
                    const meta = getAvailabilityBadge(med.availability);
                    const price = formatInrAmount(
                      isHospital ? med.ptc : med.mrp,
                      locale
                    );
                    return (
                      <tr key={med.id} className="h-11 hover:bg-background">
                        <td className="px-4 font-medium text-foreground">
                          {med.name}
                          <span className="ml-2 text-xs font-normal text-muted-foreground">
                            {categoryMap.get(med.categoryId) ?? ""}
                          </span>
                        </td>
                        <td className="px-4 text-muted-foreground">
                          {med.brandName || "—"}
                        </td>
                        <td className="px-4 text-muted-foreground">
                          {med.genericName || "—"}
                        </td>
                        <td className="px-4 text-muted-foreground">
                          {med.manufacturer}
                        </td>
                        <td className="px-4">
                          <StatusBadge tone={meta.tone} dot>
                            {dictionary.stock[meta.key]}
                          </StatusBadge>
                        </td>
                        {(website.showMrpOnPublic || isHospital) && (
                          <td className="px-4 text-right tabular-nums text-foreground">
                            {price ?? "—"}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-border lg:hidden">
              {previewMedicines.slice(0, 6).map((med) => {
                const meta = getAvailabilityBadge(med.availability);
                return (
                  <li
                    key={med.id}
                    className="flex items-start justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {med.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {[med.brandName, med.manufacturer]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <StatusBadge tone={meta.tone} dot className="shrink-0">
                      {dictionary.stock[meta.key]}
                    </StatusBadge>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-[#f4f6fb] px-4 py-3 text-xs text-muted-foreground">
              <span>{dictionary.stock.noOnlineOrderingNote}</span>
              <Link
                href={siteConfig.routes.stock}
                className="font-medium text-primary hover:underline"
              >
                {formatMessage(dictionary.stock.viewAllMedicines, { count: medicines.length })}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 5. Premises & Contact + Counter QR */}
      {(website.showContactSection || website.showQrSection) && (
        <section
          aria-labelledby="overview-contact-heading"
          className="grid grid-cols-1 gap-5 rounded-[1.5rem] bg-[#eef2ff] p-5 sm:rounded-[2rem] sm:p-8 lg:grid-cols-12 lg:gap-8"
        >
          {website.showContactSection && (
            <div
              className={
                website.showQrSection
                  ? "flex flex-col gap-4 lg:col-span-6"
                  : "flex flex-col gap-4 lg:col-span-12"
              }
            >
              <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                <h2
                  id="overview-contact-heading"
                  className="font-heading text-2xl font-bold tracking-tight text-[#17233d]"
                >
                  {dictionary.contact.sectionHeading}
                </h2>
                <Link
                  href={siteConfig.routes.contact}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark"
                >
                  {dictionary.common.viewAll}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="flex flex-col gap-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {dictionary.contact.addressLabel}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-foreground">
                      {fullAddress}
                    </dd>
                    {pharmacy.landmark && (
                      <dd className="mt-0.5 text-xs text-muted-foreground">
                        {pharmacy.landmark}
                      </dd>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {dictionary.contact.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 whitespace-pre-line text-foreground">
                      {locale === "hi" && pharmacy.operatingHours === "Mon – Sat: 08:30 AM – 10:00 PM\nSunday: 09:30 AM – 08:00 PM"
                        ? "सोम – शनि: सुबह 08:30 – रात 10:00\nरविवार: सुबह 09:30 – रात 08:00"
                        : pharmacy.operatingHours}
                    </dd>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${pharmacy.city}, ${pharmacy.state}, ${pharmacy.pincode}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    {dictionary.home.mapAction}
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </dl>
            </div>
          )}

          {website.showQrSection && (
            <div
              className={
                website.showContactSection
                  ? "lg:col-span-6"
                  : "lg:col-span-12"
              }
            >
              <CounterQrCard publicUrl={null} />
            </div>
          )}
        </section>
      )}
    </div>
  );
}



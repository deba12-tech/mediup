"use client";

import { Clock, ExternalLink, FileText, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { useDemo } from "@/components/providers/demo-provider";
import { CounterQrCard } from "@/components/public/counter-qr-card";
import { EmptyState } from "@/components/shared/empty-state";
import { useLocale } from "@/components/public/locale-provider";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDisplayDate } from "@/lib/i18n";

export function LiveLicencePage() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const { pharmacy, licences } = state;

  const addressLines = [
    pharmacy.addressLine1,
    pharmacy.addressLine2,
    pharmacy.area,
    `${pharmacy.city}, ${pharmacy.state} – ${pharmacy.pincode}`,
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-10 sm:gap-14 motion-safe:animate-fade-up">
      <div className="flex flex-col gap-3 pb-2">
        <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
          {pharmacy.firmName}
        </p>
        <h1 className="font-heading text-[clamp(2.8rem,5.5vw,4.5rem)] font-extrabold leading-[.97] tracking-[-.055em] text-[#17233d]">
          {dictionary.licence.pageTitle}
        </h1>
        <p className="max-w-3xl text-base leading-7 text-[#657187] sm:text-lg sm:leading-8">
          {dictionary.licence.pageDescription}
        </p>
      </div>

      {licences.length === 0 ? (
        <EmptyState icon={FileText} title={dictionary.licence.emptyTitle} description={dictionary.licence.emptyBody} className="border-y-0" />
      ) : <div className="grid gap-5">
        {licences.map((lic) => (
          <section key={lic.id} className="rounded-[1.5rem] border border-[#e0e7fb] bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  {lic.id === "lic-demo-20"
                    ? locale === "hi" ? "Form 20 (खुदरा ड्रग लाइसेंस)" : "Form 20 (Retail Drug Licence)"
                    : lic.id === "lic-demo-21"
                      ? locale === "hi" ? "Form 21 (अनुसूची C और C1)" : "Form 21 (Schedule C & C1)"
                      : lic.licenceType}
                </p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-foreground break-all">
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

            <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-border pt-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs text-muted-foreground">
                  {dictionary.licence.holderName}
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {lic.id.startsWith("lic-demo-") && lic.licenceHolderName.endsWith(" (Demo Holder)")
                    ? lic.licenceHolderName.replace(" (Demo Holder)", "")
                    : lic.licenceHolderName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {dictionary.licence.issuingAuthority}
                </dt>
                <dd className="mt-0.5 text-foreground">
                  {lic.id.startsWith("lic-demo-") && lic.issuingAuthority.includes("Demo Division")
                    ? locale === "hi" ? "सहायक आयुक्त (औषधि), लखनऊ मंडल" : "Assistant Commissioner (Drugs), Lucknow Division"
                    : lic.issuingAuthority || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {dictionary.licence.validity}
                </dt>
                <dd className="mt-0.5 tabular-nums text-foreground">
                  {formatDisplayDate(lic.issueDate, locale) ?? "—"} →{" "}
                  {formatDisplayDate(lic.validUntil, locale) ?? "—"}
                </dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <dt className="text-xs text-muted-foreground">
                  {dictionary.pharmacy.premisesAddress}
                </dt>
                <dd className="mt-0.5 text-foreground">
                  {addressLines.join(", ")}
                </dd>
              </div>
            </dl>

            {lic.documentName && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#dfe6f7] bg-[#f2f5ff] px-3 py-2 text-xs text-foreground">
                <FileText className="size-4 text-primary" aria-hidden="true" />
                <span>{dictionary.home.attachedDocument}: {lic.documentName}</span>
              </div>
            )}
          </section>
        ))}
      </div>}
    </div>
  );
}

export function LivePharmacistPage() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const ordered = [...state.pharmacists].sort(
    (a, b) => Number(b.isAppointed) - Number(a.isAppointed)
  );

  return (
    <div className="flex flex-col gap-10 sm:gap-14 motion-safe:animate-fade-up">
      <div className="flex flex-col gap-3 pb-2">
        <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
          {state.pharmacy.firmName}
        </p>
        <h1 className="font-heading text-[clamp(2.8rem,5.5vw,4.5rem)] font-extrabold leading-[.97] tracking-[-.055em] text-[#17233d]">
          {dictionary.pharmacist.pageTitle}
        </h1>
        <p className="max-w-3xl text-base leading-7 text-[#657187] sm:text-lg sm:leading-8">
          {dictionary.pharmacist.pageDescription}
        </p>
      </div>

      {ordered.length === 0 ? (
        <EmptyState icon={UserRound} title={dictionary.pharmacist.emptyTitle} description={dictionary.pharmacist.emptyBody} className="border-y-0" />
      ) : <div className="flex flex-col gap-5">
        {ordered.map((person) => (
          <article
            key={person.id}
            className="grid grid-cols-1 gap-6 overflow-hidden rounded-[1.5rem] border border-[#e3e8f2] bg-white p-5 shadow-sm sm:grid-cols-12 sm:rounded-[2rem] sm:p-8"
          >
            <div className="sm:col-span-4 lg:col-span-3">
              <div className="flex aspect-[4/5] w-full max-w-[240px] items-center justify-center overflow-hidden rounded-2xl border border-[#dfe6f7] bg-[#f2f5ff]">
                {person.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={person.photoUrl}
                    alt={person.fullName}
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <UserRound
                    className="size-10 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:col-span-8 lg:col-span-9">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
                    {person.fullName}
                  </h2>
                  <p className="text-sm font-medium text-primary">
                    {person.designation === "Registered Pharmacist In-Charge"
                      ? dictionary.pharmacist.designationInCharge
                      : person.designation}
                  </p>
                </div>
                {person.isAppointed && (
                  <StatusBadge tone="success" dot>
                    {dictionary.home.appointedBadge}
                  </StatusBadge>
                )}
              </div>

              {person.bio && (
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {person.bio}
                </p>
              )}

              <dl className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-border pt-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {dictionary.pharmacist.registrationNumber}
                  </dt>
                  <dd className="mt-0.5 font-mono text-base font-semibold text-foreground break-all">
                    {person.registrationNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {dictionary.pharmacist.councilName}
                  </dt>
                  <dd className="mt-0.5 text-foreground">
                  {person.id === "pharm-demo-1" && person.councilName.includes("Sample")
                    ? locale === "hi" ? "उत्तर प्रदेश फार्मेसी परिषद" : "Uttar Pradesh Pharmacy Council"
                    : person.councilName || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {dictionary.pharmacist.qualification}
                  </dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {person.qualification}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {dictionary.pharmacist.appointedDate}
                  </dt>
                  <dd className="mt-0.5 tabular-nums text-foreground">
                    {formatDisplayDate(person.appointedDate, locale) ?? "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>}

    </div>
  );
}

export function LiveContactPage() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const { pharmacy } = state;
  const fullAddress = [
    pharmacy.addressLine1,
    pharmacy.addressLine2,
    pharmacy.area,
    `${pharmacy.city}${pharmacy.district && pharmacy.district !== pharmacy.city ? `, ${pharmacy.district}` : ""}, ${pharmacy.state} – ${pharmacy.pincode}`,
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 pb-2">
        <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
          {pharmacy.firmName}
        </p>
        <h1 className="font-heading text-[clamp(2.8rem,5.5vw,4.5rem)] font-extrabold leading-[.97] tracking-[-.055em] text-[#17233d]">
          {dictionary.contact.pageTitle}
        </h1>
        <p className="max-w-3xl text-base leading-7 text-[#657187] sm:text-lg sm:leading-8">
          {dictionary.contact.pageDescription}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <dl className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                {dictionary.contact.addressLabel}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-foreground">
                {fullAddress.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
              {pharmacy.landmark && (
                <dd className="mt-1 text-xs text-muted-foreground">
                  {pharmacy.landmark}
                </dd>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  {dictionary.contact.phoneLabel}
                </dt>
                <dd className="mt-0.5 text-sm tabular-nums text-foreground">
                  <a href={`tel:${pharmacy.phone}`} className="hover:text-primary">
                    {pharmacy.phone}
                  </a>
                </dd>
              </div>
            </div>

            {pharmacy.email && (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">
                    {dictionary.contact.emailLabel}
                  </dt>
                  <dd className="mt-0.5 break-all text-sm text-foreground">
                    <a href={`mailto:${pharmacy.email}`} className="hover:text-primary">
                      {pharmacy.email}
                    </a>
                  </dd>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-start gap-3 border-t border-border pt-4">
            <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                {dictionary.contact.hoursLabel}
              </dt>
              <dd className="mt-0.5 whitespace-pre-line text-sm text-foreground">
                {locale === "hi" && pharmacy.operatingHours === "Mon – Sat: 08:30 AM – 10:00 PM\nSunday: 09:30 AM – 08:00 PM"
                  ? "सोम – शनि: सुबह 08:30 – रात 10:00\nरविवार: सुबह 09:30 – रात 08:00"
                  : pharmacy.operatingHours}
              </dd>
            </div>
          </div>
        </dl>

        <div className="flex flex-col justify-between gap-5 rounded-[1.5rem] bg-[#17233d] p-6 text-white shadow-[0_24px_55px_-42px_rgba(14,27,55,.8)] sm:rounded-[2rem] sm:p-8 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
              {dictionary.home.locationLabel}
            </p>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white">
              {pharmacy.city}, {pharmacy.state}
            </h2>
            <p className="text-sm leading-relaxed text-white/75">
              {dictionary.home.locationDescription}
            </p>
          </div>
          <a
            href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${pharmacy.city}, ${pharmacy.state}, ${pharmacy.pincode}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-2.5 text-sm font-bold text-[#17233d] transition-all hover:-translate-y-0.5 hover:bg-[#edf2ff]"
          >
            {dictionary.home.mapAction}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <CounterQrCard publicUrl={null} />
    </div>
  );
}




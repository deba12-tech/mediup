"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { BrandMark } from "@/components/brand/brand-mark";
import { PageContainer } from "@/components/layout/page-container";
import { useDemo } from "@/components/providers/demo-provider";
import { useLocale } from "@/components/public/locale-provider";
import { publicDisclosureNav } from "@/config/public-navigation";
import { siteConfig } from "@/config/site";
import { formatDisplayDate } from "@/lib/i18n";

export function SiteFooter() {
  const { locale, dictionary } = useLocale();
  const { state } = useDemo();
  const formattedUpdate = formatDisplayDate(
    state.latestStockUpdateAt,
    locale,
    true
  );

  return (
    <footer className="no-print mt-auto border-t border-[#2b3a5b] bg-[#111b31] text-white">
      <PageContainer size="wide" className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <Link href={siteConfig.routes.home} className="w-fit rounded-md">
              <BrandMark
                name={state.pharmacy.firmName}
                logoDataUrl={state.pharmacy.logoDataUrl}
                inverse
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              {dictionary.footer.description}
            </p>
            <p className="text-sm text-white/70">
              <span className="font-medium text-white">
                {dictionary.footer.lastStockUpdate}:
              </span>{" "}
              <span className="tabular-nums">
                {formattedUpdate ?? dictionary.footer.noUpdateRecorded}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h2 className="font-heading text-sm font-semibold text-white">
              {dictionary.footer.disclosureHeading}
            </h2>
            <ul className="flex flex-col gap-2">
              {publicDisclosureNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {dictionary.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:col-span-4">
            <h2 className="font-heading text-sm font-semibold text-white">
              {dictionary.contact.sectionHeading}
            </h2>
            <div className="flex flex-col gap-1.5 text-sm text-white/70">
              <p className="text-white">{state.pharmacy.addressLine1}</p>
              <p>
                {state.pharmacy.city}, {state.pharmacy.state} –{" "}
                {state.pharmacy.pincode}
              </p>
              <p className="tabular-nums">{state.pharmacy.phone}</p>
              <p className="break-all">{state.pharmacy.email}</p>
            </div>
            <div className="pt-2">
              <Link
                href={siteConfig.routes.adminLogin}
                className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-white/70 transition-colors hover:text-white"
              >
                <Lock className="size-3.5" aria-hidden="true" />
                {dictionary.common.staffPortal}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/60">
          <p className="max-w-3xl leading-relaxed">{dictionary.footer.demoIdentityNote}</p>
          <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
            <p>
              © {siteConfig.copyrightYear} {state.pharmacy.firmName}.{" "}
              {dictionary.footer.copyright}
            </p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}

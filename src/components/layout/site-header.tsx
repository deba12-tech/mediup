"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Info, Lock, Menu } from "lucide-react";
import { cn } from "cn";
import { BrandMark } from "@/components/brand/brand-mark";
import { PageContainer } from "@/components/layout/page-container";
import { useDemo } from "@/components/providers/demo-provider";
import { LanguageSelector } from "@/components/public/language-selector";
import { useLocale } from "@/components/public/locale-provider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { publicDisclosureNav } from "@/config/public-navigation";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();
  const { dictionary } = useLocale();
  const { state } = useDemo();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isActive = (href: string, match: "exact" | "prefix") =>
    match === "prefix" ? pathname.startsWith(href) : pathname === href;

  const firmName = state.pharmacy.firmName || siteConfig.name;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#e8ecf5] bg-white/95 shadow-[0_6px_24px_-22px_rgba(20,35,70,.35)] backdrop-blur-xl">
      <PageContainer size="wide">
        <div className="flex h-[4.5rem] items-center justify-between gap-2 sm:gap-5">
          <Link
            href={siteConfig.routes.home}
            className="min-w-0 shrink rounded-md"
            aria-label={`${firmName} ${dictionary.nav.home}`}
          >
            <BrandMark
              size="sm"
              name={firmName}
              logoDataUrl={state.pharmacy.logoDataUrl}
              className="sm:hidden"
            />
            <BrandMark
              name={firmName}
              logoDataUrl={state.pharmacy.logoDataUrl}
              className="hidden sm:inline-flex"
            />
          </Link>

          <nav
            aria-label={dictionary.nav.primaryAria}
            className="hidden h-full items-center gap-1 xl:flex"
          >
            {publicDisclosureNav.map((item) => {
              const active = isActive(item.href, item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex h-full items-center border-b-2 border-transparent px-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200",
                    active
                      ? "border-cobalt text-cobalt-dark"
                      : "text-[#687386] hover:border-cobalt/35 hover:text-[#17233d]"
                  )}
                >
                  {dictionary.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSelector compact />

            <Button
              size="sm"
              className="hidden rounded-full bg-cobalt px-5 text-white shadow-[0_8px_20px_-10px_rgba(40,88,232,.8)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt-dark xl:inline-flex"
              nativeButton={false}
              render={<Link href={siteConfig.routes.stock} />}
            >
              {dictionary.home.stockAction}
              <span aria-hidden="true" className="ml-1 text-base leading-none">↗</span>
            </Button>

            <div className="lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={dictionary.common.openMenu}
                    />
                  }
                >
                  <Menu aria-hidden="true" />
                </SheetTrigger>
                <SheetContent side="right" className="w-72 max-w-[90vw] gap-0 p-0">
                  <SheetHeader className="border-b border-border px-5 py-4 text-left">
                    <SheetTitle>
                      <BrandMark
                        size="sm"
                        name={firmName}
                        logoDataUrl={state.pharmacy.logoDataUrl}
                      />
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                      {dictionary.nav.mobileAria}
                    </SheetDescription>
                  </SheetHeader>

                  <nav
                    aria-label={dictionary.nav.mobileAria}
                    className="flex flex-col gap-1 p-3"
                  >
                    {publicDisclosureNav.map((item) => {
                      const active = isActive(item.href, item.match);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                            active
                              ? "bg-primary-soft text-primary-dark"
                              : "text-foreground hover:bg-secondary"
                          )}
                        >
                          {dictionary.nav[item.key]}
                        </Link>
                      );
                    })}
                  </nav>

                  <Separator />

                  <div className="flex flex-col gap-3 p-3">
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      nativeButton={false}
                      render={
                        <Link
                          href={siteConfig.routes.adminLogin}
                          onClick={() => setMobileOpen(false)}
                        />
                      }
                    >
                      <Lock data-icon="inline-start" aria-hidden="true" />
                      {dictionary.common.staffPortal}
                    </Button>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {dictionary.common.publicAccessNote}
                    </p>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </PageContainer>

      {dictionary.meta.reviewNotice && (
        <div
          role="note"
          className="border-t border-warning/25 bg-warning-soft text-warning-foreground"
        >
          <PageContainer size="wide" className="flex items-start gap-2 py-2 text-xs">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>{dictionary.meta.reviewNotice}</span>
          </PageContainer>
        </div>
      )}
    </header>
  );
}

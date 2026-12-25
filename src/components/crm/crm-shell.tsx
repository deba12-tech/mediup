"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { BrandMark } from "@/components/brand/brand-mark";
import { useDemo } from "@/components/providers/demo-provider";
import { LanguageSelector } from "@/components/public/language-selector";
import { useLocale } from "@/components/public/locale-provider";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { adminNavConfig } from "@/config/admin-navigation";
import { siteConfig } from "@/config/site";
import { CRM_LABELS } from "@/lib/i18n/crm-labels";

function CrmSidebarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLocale();
  const { state, session, signOut } = useDemo();
  const { state: sidebarState, isMobile, setOpenMobile } = useSidebar();
  const labels = CRM_LABELS[locale];
  const isCollapsed = sidebarState === "collapsed" && !isMobile;

  const handleSignOut = () => {
    signOut();
    router.replace(siteConfig.routes.adminLogin);
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="no-print">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-3">
        <Link
          href="/admin"
          onClick={() => isMobile && setOpenMobile(false)}
          className="flex h-9 items-center rounded-md"
        >
          <BrandMark
            compact={isCollapsed}
            size="sm"
            name={state.pharmacy.firmName}
            logoDataUrl={state.pharmacy.logoDataUrl}
            subtitle={labels.brandSubtitle}
          />
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-1 py-2">
        {adminNavConfig.map((group) => (
          <SidebarGroup key={group.groupKey} className="py-1.5">
            <SidebarGroupLabel className="text-xs font-semibold tracking-wide text-sidebar-foreground/70">
              {labels.groups[group.groupKey]}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.match === "prefix"
                      ? pathname.startsWith(item.href)
                      : pathname === item.href;

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={labels.nav[item.key]}
                        className="h-9"
                        render={
                          <Link
                            href={item.href}
                            onClick={() => isMobile && setOpenMobile(false)}
                          />
                        }
                      >
                        <Icon aria-hidden="true" />
                        <span>{labels.nav[item.key]}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="gap-1 p-2">
        {session && !isCollapsed && (
          <div className="px-2 py-1">
            <p className="truncate text-xs font-medium text-sidebar-foreground">
              {session.name}
            </p>
            <p className="truncate text-[11px] text-sidebar-foreground/70">
              {session.email}
            </p>
          </div>
        )}
        <SidebarMenu className="gap-0.5">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={labels.viewPublicSite}
              className="h-9"
              render={<Link href={siteConfig.routes.home} target="_blank" />}
            >
              <ExternalLink aria-hidden="true" />
              <span>{labels.viewPublicSite}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={labels.signOut}
              className="h-9"
              onClick={handleSignOut}
            >
              <LogOut aria-hidden="true" />
              <span>{labels.signOut}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail aria-label={locale === "hi" ? "साइडबार टॉगल करें" : "Toggle sidebar"} title={locale === "hi" ? "साइडबार टॉगल करें" : "Toggle sidebar"} />
    </Sidebar>
  );
}

export function CrmShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { locale } = useLocale();
  const { session, hydrated } = useDemo();
  const labels = CRM_LABELS[locale];

  React.useEffect(() => {
    if (hydrated && !session) {
      router.replace(siteConfig.routes.adminLogin);
    }
  }, [hydrated, session, router]);

  if (!hydrated || !session) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background px-4">
        <BrandMark subtitle={labels.login.sessionChecking} />
        <div className="w-full max-w-xs space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <CrmSidebarContent />
      <SidebarInset id="main-content" className="min-w-0 bg-[#f5f7fb]">
        <header className="no-print sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <SidebarTrigger className="shrink-0" aria-label={locale === "hi" ? "साइडबार टॉगल करें" : "Toggle sidebar"} title={locale === "hi" ? "साइडबार टॉगल करें" : "Toggle sidebar"} />
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <StatusBadge tone="warning" className="hidden md:inline-flex">
              {labels.demoBadge}
            </StatusBadge>
            <LanguageSelector compact />
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}


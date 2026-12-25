"use client";

import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { NavGroup } from "@/types/layout";

interface AdminShellProps {
  children: React.ReactNode;
  title?: string;
  headerActions?: React.ReactNode;
  navGroups?: NavGroup[];
  userEmail?: string | null;
  onSignOut?: () => void;
}

/**
 * Reusable private administration shell.
 * Must only be mounted inside an authenticated, server-verified admin layout.
 */
export function AdminShell({
  children,
  title = "Administration",
  headerActions,
  navGroups,
  userEmail,
  onSignOut,
}: AdminShellProps) {
  return (
    <SidebarProvider>
      <AdminSidebar
        groups={navGroups}
        userEmail={userEmail}
        onSignOut={onSignOut}
      />
      <SidebarInset id="main-content" className="min-w-0 bg-background">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger className="shrink-0" />
            <Separator orientation="vertical" className="h-5" />
            <h1 className="truncate font-heading text-sm font-semibold text-foreground">
              {title}
            </h1>
          </div>
          {headerActions && (
            <div className="flex shrink-0 items-center gap-2">
              {headerActions}
            </div>
          )}
        </header>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

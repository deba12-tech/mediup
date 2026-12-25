"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { BrandMark } from "@/components/brand/brand-mark";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { siteConfig } from "@/config/site";
import type { NavGroup } from "@/types/layout";

interface AdminSidebarProps {
  groups?: NavGroup[];
  onSignOut?: () => void;
  userEmail?: string | null;
}

export function AdminSidebar({
  groups = [],
  onSignOut,
  userEmail,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-3">
        <Link
          href={siteConfig.routes.adminDashboard}
          className="flex h-9 items-center rounded-md"
          aria-label={`${siteConfig.name} Admin`}
        >
          <BrandMark
            compact={isCollapsed}
            size="sm"
            subtitle="Operations Portal"
          />
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-1 py-2">
        {groups.map((group) => (
          <SidebarGroup key={group.title} className="py-1.5">
            <SidebarGroupLabel className="text-xs font-semibold tracking-wide text-muted-foreground">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    !item.disabled &&
                    (item.match === "prefix"
                      ? pathname.startsWith(item.href)
                      : pathname === item.href);

                  return (
                    <SidebarMenuItem key={item.href}>
                      {item.disabled ? (
                        <SidebarMenuButton
                          disabled
                          aria-disabled="true"
                          tooltip={`${item.label} (planned)`}
                          className="h-9 cursor-not-allowed text-muted-foreground opacity-60"
                        >
                          {Icon && <Icon aria-hidden="true" />}
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      ) : (
                        <SidebarMenuButton
                          isActive={active}
                          tooltip={item.label}
                          className={item.badge ? "h-9 pr-14" : "h-9"}
                          render={<Link href={item.href} />}
                        >
                          {Icon && <Icon aria-hidden="true" />}
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      )}

                      {item.badge && (
                        <SidebarMenuBadge aria-hidden="true">
                          <Badge variant="secondary" className="px-1.5 py-0">
                            {item.badge}
                          </Badge>
                        </SidebarMenuBadge>
                      )}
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
        {userEmail && !isCollapsed && (
          <p className="truncate px-2 py-1 text-xs text-muted-foreground">
            {userEmail}
          </p>
        )}
        <SidebarMenu className="gap-0.5">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="View Public Site"
              className="h-9"
              render={<Link href={siteConfig.routes.home} />}
            >
              <ExternalLink aria-hidden="true" />
              <span>View Public Site</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Sign out"
              className="h-9"
              disabled={!onSignOut}
              onClick={onSignOut}
            >
              <LogOut aria-hidden="true" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

"use client";

import { Plus } from "lucide-react";
import { cn } from "cn";
import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  compact?: boolean;
  subtitle?: string;
  name?: string;
  logoDataUrl?: string | null;
  inverse?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function BrandMark({
  compact = false,
  subtitle,
  name = siteConfig.name,
  logoDataUrl = null,
  inverse = false,
  size = "md",
  className,
}: BrandMarkProps) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      {logoDataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoDataUrl}
          alt=""
          className={cn(
            "shrink-0 rounded-md border border-border bg-surface object-cover",
            size === "sm" ? "size-7" : "size-8"
          )}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "flex shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground",
            size === "sm" ? "size-7" : "size-8"
          )}
        >
          <Plus
            className={size === "sm" ? "size-4 stroke-2" : "size-[18px] stroke-2"}
          />
        </span>
      )}
      {!compact && (
        <span className="flex min-w-0 flex-col leading-none">
          <span
            className={cn(
              "truncate font-heading font-semibold tracking-tight",
              inverse ? "text-white" : "text-foreground",
              size === "sm" ? "text-sm" : "text-[15px]"
            )}
          >
            {name}
          </span>
          {subtitle && (
            <span className={cn("mt-1 truncate text-xs font-normal", inverse ? "text-white/70" : "text-muted-foreground")}>
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}

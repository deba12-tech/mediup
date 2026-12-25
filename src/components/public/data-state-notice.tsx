"use client";

import { AlertCircle, Database } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import type { DataFetchState } from "@/types/pharmacy";

interface DataStateNoticeProps {
  state: DataFetchState;
  compact?: boolean;
}

export function DataStateNotice({
  state,
  compact = false,
}: DataStateNoticeProps) {
  const { dictionary } = useLocale();

  if (state === "configured") {
    return null;
  }

  const isUnavailable = state === "unavailable";
  const Icon = isUnavailable ? AlertCircle : Database;
  const title = isUnavailable
    ? dictionary.states.unavailableTitle
    : dictionary.states.notConfiguredTitle;
  const body = isUnavailable
    ? dictionary.states.unavailableBody
    : dictionary.states.notConfiguredBody;

  return (
    <div
      role="status"
      className={
        isUnavailable
          ? "flex items-start gap-3 rounded-lg border border-danger/25 bg-danger-soft px-4 py-3.5 text-danger-foreground"
          : "flex items-start gap-3 rounded-lg border border-warning/30 bg-warning-soft px-4 py-3.5 text-warning-foreground"
      }
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-heading text-sm font-semibold">{title}</p>
        {!compact && (
          <>
            <p className="text-sm leading-relaxed">{body}</p>
            <p className="text-xs leading-relaxed opacity-90">
              {dictionary.states.missingComplianceWarning}
            </p>
          </>
        )}
      </div>
    </div>
  );
}


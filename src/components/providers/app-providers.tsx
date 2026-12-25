"use client";

import { LocaleProvider } from "@/components/public/locale-provider";
import { DemoProvider } from "@/components/providers/demo-provider";
import { ToastProvider } from "@/components/shared/toast-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider delay={150}>
      <LocaleProvider>
        <DemoProvider>
          <ToastProvider>{children}</ToastProvider>
        </DemoProvider>
      </LocaleProvider>
    </TooltipProvider>
  );
}


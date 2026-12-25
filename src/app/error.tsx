"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/public/locale-provider";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { dictionary } = useLocale();
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:px-6"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5 text-center">
        <div className="flex size-12 items-center justify-center rounded-md border border-danger/20 bg-danger-soft text-danger">
          <AlertCircle className="size-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-xl font-semibold tracking-tight text-foreground">
            {dictionary.errors.title}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {dictionary.errors.description}
          </p>
          {error.digest && (
            <p className="font-mono text-xs text-muted-foreground">
              {dictionary.errors.reference}: {error.digest}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button onClick={reset}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            {dictionary.errors.tryAgain}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/" />}
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            {dictionary.errors.backHome}
          </Button>
        </div>
      </div>
    </main>
  );
}

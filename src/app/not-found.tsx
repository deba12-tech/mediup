"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/public/locale-provider";

export default function NotFound() {
  const { dictionary } = useLocale();
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:px-6"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5 text-center">
        <div className="flex size-12 items-center justify-center rounded-md border border-primary/15 bg-primary-soft text-primary-dark">
          <Compass className="size-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            {dictionary.errors.notFoundEyebrow}
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {dictionary.errors.notFoundTitle}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {dictionary.errors.notFoundDescription}
          </p>
        </div>
        <Button nativeButton={false} render={<Link href="/" />}>
          <ArrowLeft data-icon="inline-start" aria-hidden="true" />
          {dictionary.errors.returnHome}
        </Button>
      </div>
    </main>
  );
}

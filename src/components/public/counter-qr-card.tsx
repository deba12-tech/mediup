"use client";

import * as React from "react";
import QRCode from "qrcode";
import { Check, Copy, Printer, QrCode } from "lucide-react";
import { useLocale } from "@/components/public/locale-provider";
import { Button } from "@/components/ui/button";
import { QrPrintCard } from "@/components/qr/qr-print-card";
import { useDemo } from "@/components/providers/demo-provider";

interface CounterQrCardProps {
  /** Canonical configured public URL (from NEXT_PUBLIC_SITE_URL). */
  publicUrl: string | null;
}

function subscribeNoop() {
  return () => {};
}

function getBrowserOrigin() {
  return window.location.origin;
}

function getServerOrigin() {
  return "";
}

export function CounterQrCard({ publicUrl }: CounterQrCardProps) {
  const { dictionary } = useLocale();
  const { state } = useDemo();
  const browserOrigin = React.useSyncExternalStore(
    subscribeNoop,
    getBrowserOrigin,
    getServerOrigin
  );
  const resolvedUrl = publicUrl ?? (browserOrigin || null);

  const [qrDataUrl, setQrDataUrl] = React.useState<string | null>(null);
  const [qrError, setQrError] = React.useState(false);
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">(
    "idle"
  );

  React.useEffect(() => {
    let active = true;
    if (!resolvedUrl) return;

    QRCode.toDataURL(resolvedUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: "#202824",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
          setQrError(false);
        }
      })
      .catch(() => {
        if (active) {
          setQrDataUrl(null);
          setQrError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [resolvedUrl]);

  const handleCopy = async () => {
    if (!resolvedUrl) return;
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 2500);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-start sm:p-5">
      <div className="flex size-36 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface p-1.5">
        {qrDataUrl && !qrError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qrDataUrl}
            alt={dictionary.contact.qrAlt}
            width={144}
            height={144}
            className="size-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 px-2 text-center text-muted-foreground">
            <QrCode className="size-7" aria-hidden="true" />
            <span className="text-[11px] leading-tight">
              {qrError
                ? dictionary.contact.qrUnavailable
                : dictionary.common.notAvailable}
            </span>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-heading text-base font-semibold text-foreground">
            {dictionary.contact.qrHeading}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {dictionary.contact.qrDescription}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">
            {dictionary.contact.qrUrlLabel}
          </span>
          <p className="rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-foreground break-all">
            {resolvedUrl ?? dictionary.common.notAvailable}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!resolvedUrl}
            onClick={handleCopy}
          >
            {copyState === "copied" ? (
              <Check data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Copy data-icon="inline-start" aria-hidden="true" />
            )}
            {copyState === "copied"
              ? dictionary.common.copied
              : copyState === "error"
                ? dictionary.common.copyFailed
                : dictionary.common.copyUrl}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!resolvedUrl}
            onClick={() => window.print()}
          >
            <Printer data-icon="inline-start" aria-hidden="true" />
            {dictionary.contact.printStandee}
          </Button>
        </div>
      </div>
      {resolvedUrl && <QrPrintCard printOnly pharmacyName={state.pharmacy.firmName} url={resolvedUrl} />}
    </div>
  );
}


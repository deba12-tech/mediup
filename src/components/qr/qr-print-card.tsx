"use client";

import * as React from "react";
import QRCode from "qrcode";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MaskButton } from "@/components/ui/mask-button";
import { useLocale } from "@/components/public/locale-provider";

interface QrPrintCardProps {
  pharmacyName: string;
  url?: string;
  printOnly?: boolean;
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not prepare the QR image."));
    image.src = source;
  });
}

export function QrPrintCard({ pharmacyName, url: configuredUrl, printOnly = false }: QrPrintCardProps) {
  const { dictionary } = useLocale();
  const [qr, setQr] = React.useState<{ url: string; data: string } | null>(null);
  const url = qr?.url ?? configuredUrl ?? "https://citycare.demo";
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    const destination = configuredUrl ?? window.location.origin;
    void QRCode.toDataURL(destination, {
      width: 800,
      margin: 4,
      errorCorrectionLevel: "H",
      color: { dark: "#104B3B", light: "#FFFFFF" },
    }).then((data) => {
      if (active) setQr({ url: destination, data });
    });
    return () => { active = false; };
  }, [configuredUrl]);

  const downloadPng = async () => {
    if (!qr?.data) return;
    setBusy(true);
    try {
      const image = await loadImage(qr.data);
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 1800;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas is unavailable.");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = "#176B50";
      context.lineWidth = 8;
      context.strokeRect(34, 34, 1132, 1732);
      context.fillStyle = "#176B50";
      context.fillRect(94, 100, 74, 74);
      context.fillStyle = "#ffffff";
      context.fillRect(124, 113, 14, 48);
      context.fillRect(107, 130, 48, 14);
      context.textAlign = "left";
      context.fillStyle = "#104B3B";
      context.font = "700 48px Arial, sans-serif";
      context.fillText(pharmacyName, 195, 154, 875);
      context.fillStyle = "#707B74";
      context.font = "600 23px Arial, sans-serif";
      context.fillText(dictionary.overview.summaryLabel.toUpperCase(), 96, 236);
      context.strokeStyle = "#E5E9E5";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(96, 272);
      context.lineTo(1104, 272);
      context.stroke();
      context.drawImage(image, 190, 330, 820, 820);
      context.textAlign = "center";
      context.fillStyle = "#104B3B";
      context.font = "700 43px Arial, sans-serif";
      context.fillText(dictionary.contact.scanHeadline.toUpperCase(), 600, 1260);
      context.fillStyle = "#58635C";
      context.font = "400 30px Arial, sans-serif";
      context.fillText(dictionary.contact.qrStandeeNote, 600, 1324);
      context.fillStyle = "#176B50";
      context.fillRect(550, 1420, 100, 5);
      context.fillStyle = "#202824";
      context.font = "400 24px Arial, sans-serif";
      context.fillText(url, 600, 1494, 1000);
      context.fillStyle = "#707B74";
      context.font = "500 19px Arial, sans-serif";
      context.fillText(dictionary.contact.illustrativeNote, 600, 1635);

      const anchor = document.createElement("a");
      anchor.download = "citycare-qr-standee.png";
      anchor.href = canvas.toDataURL("image/png");
      anchor.click();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
    <div className={printOnly ? "hidden" : "w-full max-w-xl space-y-5"}>
      <div className="mx-auto flex aspect-[2/3] w-full max-w-[300px] flex-col items-center border border-border bg-white px-5 py-5 text-center shadow-sm sm:max-w-[340px] sm:px-7 sm:py-6">
        <div className="flex w-full items-center gap-2.5 border-b border-border pb-3 text-left">
          <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center bg-primary text-lg font-semibold text-white">+</span>
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-bold text-primary-dark">{pharmacyName}</p>
            <p className="text-[9px] font-semibold tracking-[.16em] text-muted-foreground">{dictionary.overview.summaryLabel}</p>
          </div>
        </div>
        {qr?.data ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qr.data} alt={`QR code for ${url}`} className="my-auto aspect-square w-[78%] object-contain" />
        ) : <div className="my-auto aspect-square w-[78%] animate-pulse bg-secondary" aria-label="Preparing QR code" />}
        <div className="w-full border-t border-border pt-4">
          <p className="font-heading text-[15px] font-bold tracking-wide text-primary-dark">{dictionary.contact.scanHeadline}</p>
          <p className="mx-auto mt-2 max-w-[220px] text-[11px] leading-relaxed text-muted-foreground">{dictionary.contact.qrDescription}</p>
          <span aria-hidden="true" className="mx-auto my-3 block h-1 w-9 bg-primary" />
          <p className="break-all text-[9px] text-foreground">{url}</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <MaskButton mask="forest" onClick={() => window.print()} disabled={!qr?.data}><Printer/>{dictionary.contact.printStandee}</MaskButton>
        <Button variant="outline" onClick={() => void downloadPng()} disabled={!qr?.data || busy}>
          <Download/>{busy ? dictionary.contact.preparingPng : dictionary.contact.downloadStandee}
        </Button>
      </div>
    </div>
      <div id="qr-print-root" aria-hidden="true">
        <article className="qr-standee">
          <header className="qr-standee-brand">
            <span className="qr-standee-mark">+</span>
            <span className="qr-standee-name">{pharmacyName}</span>
          </header>
          <p className="qr-standee-kicker">{dictionary.overview.summaryLabel.toUpperCase()}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {qr?.data && <img className="qr-standee-code" src={qr.data} alt="" />}
          <h1>{dictionary.contact.scanHeadline}</h1>
          <p className="qr-standee-description">{dictionary.contact.qrStandeeNote}</p>
          <span className="qr-standee-rule" />
          <p className="qr-standee-url">{url}</p>
          <p className="qr-standee-demo">{dictionary.contact.illustrativeNote}</p>
        </article>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { LiveLicencePage } from "@/components/public/live-public-detail-pages";

export const metadata: Metadata = {
  title: "Drug Licence Details",
  description: "Pharmacy drug licence numbers and holder details.",
};

export default function LicencePage() {
  return (
    <PageContainer size="wide" className="py-8 sm:py-10">
      <LiveLicencePage />
    </PageContainer>
  );
}

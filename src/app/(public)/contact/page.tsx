import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { LiveContactPage } from "@/components/public/live-public-detail-pages";

export const metadata: Metadata = {
  title: "Contact & Licensed Premises",
  description: "Licensed premises address, phone, email, hours, and QR code.",
};

export default function ContactPage() {
  return (
    <PageContainer size="wide" className="py-8 sm:py-10">
      <LiveContactPage />
    </PageContainer>
  );
}

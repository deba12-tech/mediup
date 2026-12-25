import { PageContainer } from "@/components/layout/page-container";
import { LivePublicOverview } from "@/components/public/live-public-overview";

export default function HomePage() {
  return (
      <PageContainer size="wide" className="pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 lg:pb-16">
      <LivePublicOverview />
    </PageContainer>
  );
}

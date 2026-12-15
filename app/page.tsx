import { AcctBentoGridSection } from "@/components/acct/BentoGridSection";
import { AcctCaseCardsSection } from "@/components/acct/CaseCardsSection";
import { AcctDeveloperCtaSection } from "@/components/acct/DeveloperCtaSection";
import { AcctFooter } from "@/components/acct/Footer";
import { AcctHeroSection } from "@/components/acct/HeroSection";
import { AcctMetricsSection } from "@/components/acct/MetricsSection";
import { AcctNavbar } from "@/components/acct/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#0F1117]">
      <AcctNavbar />
      <main>
        <AcctHeroSection />
        <AcctBentoGridSection />
        <AcctMetricsSection />
        <AcctCaseCardsSection />
        <AcctDeveloperCtaSection />
      </main>
      <AcctFooter />
    </div>
  );
}

import { CaseStudio } from "@/components/case-studio";
import { DarkTransition } from "@/components/dark-transition";
import { EngineeringSystemSection } from "@/components/engineering-system-section";
import { HeroSection } from "@/components/hero-section";
import { MetricStrip } from "@/components/metric-strip";
import { ProductMap } from "@/components/product-map";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SupportingProject } from "@/components/supporting-project";
import { TossFitMatrix } from "@/components/toss-fit-matrix";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <MetricStrip />
        <ProductMap />
        <CaseStudio />
        <TossFitMatrix />
        <DarkTransition />
        <SupportingProject />
        <EngineeringSystemSection />
      </main>
      <SiteFooter />
    </>
  );
}

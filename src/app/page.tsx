import CaseStudio from "@/components/case-studio";
import EngineeringSystemSection from "@/components/engineering-system-section";
import HeroSection from "@/components/hero-section";
import MetricStrip from "@/components/metric-strip";
import ProductMap from "@/components/product-map";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SupportingProject from "@/components/supporting-project";
import SystemBoundary from "@/components/system-boundary";

export default function HomePage() {
  return (
    <>
      {/* Site navigation */}
      <SiteHeader />
      <main>
        {/* Hero / Identity Console section */}
        <HeroSection />
        {/* Operating Snapshot section */}
        <MetricStrip />
        {/* SITI Product System section */}
        <ProductMap />
        {/* Case Explorer section */}
        <CaseStudio />
        {/* System Boundary section */}
        <SystemBoundary />
        {/* 52! Supporting Project section */}
        <SupportingProject />
        {/* Engineering Foundation section */}
        <EngineeringSystemSection />
      </main>
      {/* Archive / Contact section */}
      <SiteFooter />
    </>
  );
}

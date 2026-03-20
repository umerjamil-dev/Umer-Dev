import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import IndustriesSection from "@/components/IndustriesSection";
import IndustryCoverSection from "@/components/IndustryCoverSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";
import QueryForm from "@/components/QueryForm";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <ProductsSection />
    {/* <IndustryCoverSection /> */}
    <IndustriesSection />
    <StatsSection />
    <FeaturesSection />
    <ProcessSection />
    <CTASection />
    <QueryForm />
    <Footer />
  </div>
);

export default Index;

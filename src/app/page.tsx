import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionRail } from "@/components/SectionRail";
import { MobileDock } from "@/components/MobileDock";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { ProductProof } from "@/components/ProductProof";
import { ModulesMap } from "@/components/ModulesMap";
import { HowItWorks } from "@/components/HowItWorks";
import { Gallery } from "@/components/Gallery";
import { Manifesto } from "@/components/Manifesto";
import { Footer } from "@/components/Footer";

export default function IntroPage() {
  return (
    <>
      <a href="#main" className="skip">
        Перейти к содержимому
      </a>
      <ScrollProgress />
      <Nav />
      <SectionRail />
      <MobileDock />
      <main id="main">
        <Hero />
        <Problem />
        <ProductProof />
        <ModulesMap />
        <HowItWorks />
        <Gallery />
        <Manifesto />
        <Footer />
      </main>
    </>
  );
}

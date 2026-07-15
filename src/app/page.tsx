import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { ProductProof } from "@/components/ProductProof";
import { ModulesMap } from "@/components/ModulesMap";
import { HowItWorks } from "@/components/HowItWorks";
import { Manifesto } from "@/components/Manifesto";
import { Footer } from "@/components/Footer";

export default function IntroPage() {
  return (
    <main>
      <Nav />
      <Hero />
      <Problem />
      <ProductProof />
      <ModulesMap />
      <HowItWorks />
      <Manifesto />
      <Footer />
    </main>
  );
}

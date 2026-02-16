import Hero from "@/components/sections/Hero";
import Section from "@/components/sections/Section";
import ProductSelector from "@/components/sections/ProductSelector";

import ProductSpecs from '@/components/sections/ProductSpecs';

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />
      <div className="relative z-10 bg-black">
        <Section id="section-1" />
        <Section id="section-new" />
        <Section id="section-new-2" />
        <Section id="section-new-3" fullWidth={true}>
          <ProductSpecs />
        </Section>
      </div>
    </main>
  );
}

import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import FAQSection from "@/components/FAQSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <ScrollReveal>
        <WhySection />
      </ScrollReveal>
      <ScrollReveal>
        <GuaranteeSection />
      </ScrollReveal>
      <ScrollReveal>
        <FAQSection />
      </ScrollReveal>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </main>
  );
};

export default Index;

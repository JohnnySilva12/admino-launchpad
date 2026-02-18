import Hero from "@/components/Hero";
import DoctorSection from "@/components/DoctorSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <DoctorSection />
      <GuaranteeSection />
      <Footer />
    </main>
  );
};

export default Index;

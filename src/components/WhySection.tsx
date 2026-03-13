import { CheckCircle } from "lucide-react";
import heroBackground from "@/assets/hero-background.webp";

const benefits = [
  {
    title: "99% Absorption Rate:",
    text: "Unlike dietary proteins, our amino acids are delivered directly to your muscles, bypassing ineffective digestive processes.",
  },
  {
    title: "Reversing Muscle Atrophy:",
    text: "We provide the precise fuel your body needs to stop the wasting cycle and trigger regrowth.",
  },
  {
    title: "Restoring Your Independence:",
    text: 'Our goal is not just "gym strength" — it is giving you the power to handle daily activities, such as walking, climbing stairs and staying active on your own.',
  },
  {
    title: "Doctor-Formulated:",
    text: "Developed by Dr. Frank Shallenberger, based on decades of specialized clinical practice in regenerative medicine.",
  },
];

const WhySection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-10">
          <span className="text-gradient-gold">Why Does Your Muscle Mass Keep Declining</span>
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed text-center">
          Many common supplements fail to halt muscle atrophy because your body can no longer process standard proteins as efficiently as before. <span className="text-gradient-gold font-bold">Advanced Amino Formula</span> acts differently:
        </p>
        <div className="mt-10 space-y-6">
          {benefits.map((b, i) => (
            <div key={i} className="flex items-start gap-4">
              <CheckCircle className="w-7 h-7 text-secondary flex-shrink-0 mt-1" />
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed">
                <span className="font-semibold text-secondary">{b.title}</span> {b.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;

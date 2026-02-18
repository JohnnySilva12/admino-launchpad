import { ArrowRight, Play } from "lucide-react";
import drFrank from "@/assets/dr-frank.webp";
import sectionBg from "@/assets/doctor-section-bg.webp";

const DoctorSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background image */}
      <img
        src={sectionBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
          <span className="text-gradient-gold">Meet the Visionary Behind the Formula</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              Dr. Frank Shallenberger, M.D has been a pioneer in anti-aging and regenerative medicine for over 40 years. As the clinical director of the Nevada Center for Alternative & Anti-Aging Medicine, he realized that his senior patients weren't eating enough—but because they weren't absorbing enough.
            </p>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mt-6">
              This led him to develop the <span className="text-gradient-gold font-semibold">Advanced Amino Formula</span>: a precise "Master Ratio" designed to bypass digestion and go straight to the muscles. Today, his breakthrough is the gold standard for those who refuse to let age dictate their strength.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src={drFrank}
              alt="Dr. Frank Shallenberger"
              className="w-full max-w-sm rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col items-center mt-12">
          <p className="text-lg text-secondary font-semibold mb-3">Ready to restore your muscle mass?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#Order"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta group"
            onClick={() => {
              const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
              if (w.gtag) {
                w.gtag('event', 'conversion', {
                  'send_to': 'AW-17690076155/n9JUCIbO-98bEPvHpPNB'
                });
              }
            }}
          >
            View Exclusive Discount Packages
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/VSL-V1.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 group"
          >
            <Play className="w-5 h-5 mr-2" />
            Watch Dr. Shallenberger's Presentation
          </a>
          </div>
          <a
            href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#aff=JohnnySilva1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary/80 hover:text-secondary underline text-sm mt-4 transition-colors"
          >
            Not sure yet? Click here to see how the 8 Essential Aminos work
          </a>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;

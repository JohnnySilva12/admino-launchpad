import { Shield, Zap, Heart, ChevronDown } from "lucide-react";
import heroBackground from "@/assets/hero-background.webp";
import productBottle from "@/assets/product-bottle-hero.webp";

const Hero = () => {
  return (
    <section 
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: 'calc(100vh - env(safe-area-inset-bottom))' }}
    >
      {/* Background image - using img for better Safari/iOS compatibility */}
      <img 
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center' }}
      />
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/60" style={{ WebkitBackfaceVisibility: 'hidden' }} />
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Left - Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 leading-tight animate-fade-in">
              <span className="text-gradient-gold">Dr. Frank Shallenberger's Breakthrough: The Only Essential Amino Acid Formula Designed to Stop Age-Related Muscle Loss</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-primary-foreground/90 mb-6 animate-fade-in">
              A Natural Alternative for Your Well-being
            </h2>

            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in-delay">
              Stop the cycle of muscle wasting. This fast-acting formula reaches your bloodstream in minutes, providing the essential building blocks your body can no longer get from food alone.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-10 text-primary-foreground/90 animate-fade-in-delay">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span>More Energy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span>Stronger Immunity</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span>Mental Focus</span>
              </div>
            </div>
          </div>

          {/* Right - Product Image */}
          <div className="flex justify-center animate-fade-in-delay group/bottle cursor-pointer">
            <img
              src={productBottle}
              alt="Advanced Amino Formula bottle"
              className="w-full max-w-sm drop-shadow-2xl transition-all duration-500 ease-out animate-float group-hover/bottle:scale-110 group-hover/bottle:drop-shadow-[0_20px_40px_rgba(212,175,55,0.4)] group-hover/bottle:-translate-y-3"
            />
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 w-full max-w-3xl mx-auto animate-fade-in-delay overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/10 backdrop-blur-sm">
                <th className="px-4 py-3 text-sm md:text-base font-bold text-primary-foreground border-b border-white/20">Feature</th>
                <th className="px-4 py-3 text-sm md:text-base font-bold text-primary-foreground border-b border-white/20">Common Protein & BCAAs</th>
                <th className="px-4 py-3 text-sm md:text-base font-bold text-secondary border-b border-white/20">Advanced Amino Formula</th>
              </tr>
            </thead>
            <tbody className="text-primary-foreground/90 text-sm md:text-base">
              <tr className="border-b border-white/10">
                <td className="px-4 py-3 font-semibold">Muscle Recovery</td>
                <td className="px-4 py-3 text-primary-foreground/70">Partial (Missing key building blocks)</td>
                <td className="px-4 py-3 font-semibold text-secondary">Complete (All 8 Essential Aminos)</td>
              </tr>
              <tr className="border-b border-white/10 bg-white/5">
                <td className="px-4 py-3 font-semibold">Body Absorption</td>
                <td className="px-4 py-3 text-primary-foreground/70">Low (Mostly wasted as nitrogen)</td>
                <td className="px-4 py-3 font-semibold text-secondary">99% Utilization (Perfect Ratio)</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="px-4 py-3 font-semibold">Speed of Action</td>
                <td className="px-4 py-3 text-primary-foreground/70">Slow (2–4 hours for digestion)</td>
                <td className="px-4 py-3 font-semibold text-secondary">Rapid (Into muscles in 23 mins)</td>
              </tr>
              <tr className="border-b border-white/10 bg-white/5">
                <td className="px-4 py-3 font-semibold">Digestive Comfort</td>
                <td className="px-4 py-3 text-primary-foreground/70">Often causes bloating or gas</td>
                <td className="px-4 py-3 font-semibold text-secondary">Gentle (Zero metabolic waste)</td>
              </tr>
              <tr className="bg-white/10">
                <td className="px-4 py-3 font-semibold">Doctor Trusted</td>
                <td className="px-4 py-3 text-primary-foreground/70">Mass-produced generic</td>
                <td className="px-4 py-3 font-semibold text-secondary">Formulated by Dr. Shallenberger</td>
              </tr>
            </tbody>
          </table>
          <div className="flex justify-center mt-6">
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
              👉 Get the 99% Absorption Formula – Save Up to $40.20
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

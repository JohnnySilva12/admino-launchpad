import { Shield, Zap, Heart, ArrowRight } from "lucide-react";
import productBottle from "@/assets/product-bottle.png";
import heroBackground from "@/assets/hero-background.webp";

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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8 animate-fade-in">
              <span className="badge-trust">
                <Shield className="w-4 h-4" />
                100% Natural
              </span>
              <span className="badge-trust">
                <Zap className="w-4 h-4" />
                Fast Absorption
              </span>
              <span className="badge-trust">
                <Heart className="w-4 h-4" />
                Clinically Tested
              </span>
            </div>

            {/* Main headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
              Transform Your Health with{" "}
              <span className="text-gradient-gold">Admino Advanced Formula</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto lg:mx-0 animate-fade-in-delay">
              The advanced formula that combines the best nutrients to boost 
              your immunity, increase your energy, and improve your overall well-being.
            </p>

            {/* Benefits list */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10 text-primary-foreground/90 animate-fade-in-delay">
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

            {/* CTA button */}
            <div className="flex justify-center lg:justify-center animate-fade-in-delay w-full">
              <a 
                href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#aff=JohnnySilva1" 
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
                CHECK IT OUT HERE
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-12 pt-8 border-t border-primary-foreground/10 animate-fade-in-delay">
              <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-secondary">+50,000</div>
                  <div className="text-sm text-primary-foreground/70">Happy Customers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-secondary">4.9/5</div>
                  <div className="text-sm text-primary-foreground/70">Average Rating</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-secondary">98%</div>
                  <div className="text-sm text-primary-foreground/70">Would Recommend</div>
                </div>
              </div>
            </div>
          </div>

          {/* Product image */}
          <div className="flex justify-center lg:justify-end animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-3xl scale-75" />
              <img 
                src={productBottle} 
                alt="Admino Advanced Formula supplement bottle" 
                className="relative z-10 w-80 md:w-96 lg:w-[450px] drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

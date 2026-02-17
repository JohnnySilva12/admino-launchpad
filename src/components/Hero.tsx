import { Shield, Zap, Heart, ChevronDown } from "lucide-react";
import heroBackground from "@/assets/hero-background.webp";
import productBottle from "@/assets/product-bottle-hero.png";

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
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Text content */}
          <div className="text-center lg:text-left">
            <p className="text-sm text-white mb-8 animate-fade-in">
              - Please note that some of the links on this website are affiliate links and we earn a commission if you choose to make a purchase, with zero additional cost for you.
            </p>

            {/* Main headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight animate-fade-in">
              <span className="text-gradient-gold">Dr. Frank Shallenberger's Breakthrough: The Only Essential Amino Acid Formula Designed to Stop Age-Related Muscle Loss</span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl font-semibold text-primary-foreground/90 mb-6 animate-fade-in">
              A Natural Alternative for Your Well-being
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto lg:mx-0 animate-fade-in-delay">
              - Discover how an essential amino acid supplement can support your vitality and strength as you age.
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

            {/* Read below button */}
            <div className="flex justify-center animate-fade-in-delay">
              <button
                onClick={() => {
                  const doctorSection = document.querySelector('section:nth-of-type(2)');
                  doctorSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-cta group"
              >
                Read Below
                <ChevronDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Capsules image */}
          <div className="hidden lg:flex justify-center items-center animate-fade-in">
            <img 
              src={productBottle}
              alt="Advanced Amino Formula supplement bottle with money-back guarantee badge"
              className="w-full max-w-md object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { ArrowRight } from "lucide-react";
import heroBackground from "@/assets/hero-background.webp";
import moneyBackBadge from "@/assets/money-back-badge.png";

const GuaranteeSection = () => {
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
        <div
          className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12"
          style={{
            background: "hsl(var(--primary-foreground) / 0.06)",
            border: "2px solid hsl(42 85% 55% / 0.45)",
            boxShadow: "0 0 40px hsl(42 85% 55% / 0.12), inset 0 1px 0 hsl(42 85% 55% / 0.1)",
          }}
        >
          <a
            href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm?aff=JohnnySilva1#Guarantee"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <img
              src={moneyBackBadge}
              alt="100% Money Back Guaranteed"
              className="w-36 md:w-48 drop-shadow-2xl transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_25px_rgba(218,165,32,0.5)] cursor-pointer"
            />
          </a>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient-gold">
                Your Investment is Fully Protected: The 90-Day "Feel the Difference" Guarantee
              </span>
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-6">
              Dr. Shallenberger is so confident in the Advanced Amino Formula that he's taking all the risk on himself. You have a full 90 days to experience the surge in energy and renewed strength. If you aren't 100% satisfied, simply send back the bottles (even if empty!) for a full, courteous refund. No questions asked.
            </p>
            <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed mb-10 font-semibold italic" style={{ color: "hsl(42 85% 55%)" }}>
              ⚠️ Due to high demand, stock is critically low. Click below to secure your supply and activate your 90-Day Money-Back Guarantee before this batch sells out.
            </p>
            <a
              href="https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#Order"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta group"
            >
              Try it Risk-Free For 90 Days – Secure Your Discount
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;

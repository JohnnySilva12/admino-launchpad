import { ArrowRight, ShieldCheck } from "lucide-react";

const GuaranteeSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <ShieldCheck className="w-16 h-16 text-secondary mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          <span className="text-gradient-gold">
            Your Investment is Fully Protected: The 90-Day "Feel the Difference" Guarantee
          </span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
          Dr. Shallenberger is so confident in the Advanced Amino Formula that he's taking all the risk on himself. You have a full 90 days to experience the surge in energy and renewed strength. If you aren't 100% satisfied, simply send back the bottles (even if empty!) for a full, courteous refund. No questions asked.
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
    </section>
  );
};

export default GuaranteeSection;

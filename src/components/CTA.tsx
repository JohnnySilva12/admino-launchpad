import { ArrowRight, Check, ShieldCheck, Truck, RefreshCcw } from "lucide-react";

const guarantees = [
  { icon: ShieldCheck, text: "30-Day Guarantee" },
  { icon: Truck, text: "Free US Shipping" },
  { icon: RefreshCcw, text: "Hassle-Free Returns" },
];

const CTA = () => {
  return (
    <section id="buy" className="hero-gradient py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Start Your Transformation Today
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Don't wait any longer to feel the difference. Thousands have already transformed their 
            health with Admino Advanced Formula.
          </p>

          {/* Price section */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 mb-8 max-w-xl mx-auto">
            <div className="text-primary-foreground/70 text-lg mb-2">Special Offer</div>
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-2xl text-primary-foreground/50 line-through">$99.00</span>
              <span className="text-5xl font-bold text-secondary">$69.00</span>
            </div>
            <p className="text-primary-foreground/70 mb-6">or 4 interest-free payments of $17.25</p>
            
            {/* Benefits checklist */}
            <div className="space-y-3 text-left mb-8">
              {[
                "Exclusive formula with 23 nutrients",
                "30-day supply",
                "Visible results in up to 14 days",
                "Bonus: Healthy Eating Guide",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 text-primary-foreground">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <a href="#" className="btn-cta w-full group">
              Claim My Offer
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Guarantees */}
          <div className="flex flex-wrap justify-center gap-6">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-2 text-primary-foreground/80">
                <guarantee.icon className="w-5 h-5 text-secondary" />
                <span>{guarantee.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

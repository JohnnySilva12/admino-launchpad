import heroBackground from "@/assets/hero-background.webp";

const faqs = [
  {
    q: "How soon will I feel the difference in my muscle strength?",
    a: "While every body is unique, many of Dr. Shallenberger's patients report feeling an increase in daily energy and stability within the first <strong>2 to 3 weeks</strong> of consistent use. For structural muscle recovery (Sarcopenia), we recommend the 3-bottle protocol.",
  },
  {
    q: "Is Advanced Amino safe to take with my other medications?",
    a: "Advanced Amino is a pure formula of essential amino acids, which are the building blocks of life already present in your body. However, we always recommend showing the label to your doctor, as Dr. Shallenberger himself advises for any new supplement.",
  },
  {
    q: "Why is this formula better than standard Whey Protein?",
    a: "Unlike protein powders that require heavy digestion (often difficult for seniors), Advanced Amino is <strong>99% utilized</strong> by the body. It goes straight to your muscles without the digestive strain, bloating, or extra calories found in shakes.",
  },
  {
    q: "How do I take Advanced Amino?",
    a: "It's simple. Take 5 tablets daily. For best results in muscle synthesis, many customers prefer taking them 30 minutes before a meal or a light walk.",
  },
  {
    q: "What if it doesn't work for me?",
    a: 'You are fully protected by our <strong>90-Day "Empty Bottle" Guarantee</strong>. If you don\'t feel stronger and more active, simply return the bottles (even if empty) for a full refund. No questions asked.',
  },
];

const FAQSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-14">
          <span className="text-gradient-gold">Frequently Asked Questions</span>
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "hsl(var(--primary-foreground) / 0.06)",
                border: "1px solid hsl(42 85% 55% / 0.2)",
              }}
            >
              {/* Question */}
              <div
                className="px-6 py-4 flex items-start gap-3"
                style={{
                  borderBottom: "1px solid hsl(42 85% 55% / 0.15)",
                  background: "hsl(42 85% 55% / 0.08)",
                }}
              >
                <span
                  className="text-gradient-gold font-bold text-lg mt-0.5 shrink-0"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Q:
                </span>
                <p
                  className="text-lg md:text-xl font-bold text-gradient-gold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {faq.q}
                </p>
              </div>
              {/* Answer */}
              <div className="px-6 py-5 flex items-start gap-3">
                <span className="font-bold text-secondary text-lg mt-0.5 shrink-0">A:</span>
                <p
                  className="text-base md:text-lg text-primary-foreground/85 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: faq.a }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

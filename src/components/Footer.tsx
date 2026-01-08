const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        {/* Legal section */}
        <div>
          <div className="bg-primary-foreground/5 rounded-xl p-6 mb-8">
            <h4 className="font-semibold text-sm mb-3 text-secondary">
              ⚠️ Legal Disclaimer and Terms of Use
            </h4>
            <p className="text-xs text-primary-foreground/60 leading-relaxed mb-4">
              <strong>WARNING:</strong> This product is a dietary supplement and does not replace 
              a balanced diet and healthy lifestyle habits. Results may vary 
              from person to person. It is not intended to diagnose, treat, cure, or prevent 
              any disease. Always consult a doctor or nutritionist before starting 
              any supplementation, especially if you are pregnant, breastfeeding, taking 
              medications, or have any pre-existing health condition.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed mb-4">
              <strong>TERMS OF USE:</strong> By purchasing this product, you agree to our 
              terms and conditions of sale. The testimonials presented are from real customers, 
              however individual results may vary. Images are for illustrative purposes only. 
              Product registered in accordance with current health regulations.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed">
              <strong>CONTRAINDICATIONS:</strong> Not recommended for individuals under 18 years of age, 
              pregnant or breastfeeding women, and people with hypersensitivity to the formula's components. 
              Keep out of reach of children. Store in a cool, dry place.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
            <p>© 2024 Admino Advanced Formula. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Returns & Refunds</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

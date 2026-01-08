const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">Admino Advanced Formula</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Supplement developed with the highest quality standards to 
              promote your health and well-being naturally and effectively.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#benefits" className="hover:text-primary-foreground transition-colors">Benefits</a></li>
              <li><a href="#testimonials" className="hover:text-primary-foreground transition-colors">Testimonials</a></li>
              <li><a href="#buy" className="hover:text-primary-foreground transition-colors">Buy Now</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Toll-Free: 1-800-123-4567</li>
              <li>support@admino.com</li>
              <li>Mon to Fri, 9am to 6pm EST</li>
            </ul>
          </div>
        </div>

        {/* Legal section */}
        <div className="border-t border-primary-foreground/20 pt-8">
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

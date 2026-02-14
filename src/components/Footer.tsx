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
              <strong>WARNING:</strong> These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure or prevent any disease.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed mb-4">
              <strong>AFFILIATE DISCLOSURE:</strong> For complete transparency and in compliance with regulations, we inform you that we may receive financial compensation when you click and purchase through partner links that we promote. This helps keep this website running.
            </p>
            <p className="text-xs text-primary-foreground/60 leading-relaxed">
              Dr. Frank Shallenberger is a paid medical advisor for Advanced Bionutritionals. As an independent affiliate, I may earn a commission if you choose to purchase through the links on this page.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
            <p>© 2024 Limited Time Coupons. All rights reserved.</p>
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

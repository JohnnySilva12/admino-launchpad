import { Shield, Zap, Heart, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero-gradient relative min-h-screen flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in">
            <span className="badge-trust">
              <Shield className="w-4 h-4" />
              100% Natural
            </span>
            <span className="badge-trust">
              <Zap className="w-4 h-4" />
              Absorção Rápida
            </span>
            <span className="badge-trust">
              <Heart className="w-4 h-4" />
              Clinicamente Testado
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
            Transforme Sua Saúde com{" "}
            <span className="text-gradient-gold">Admino Advanced Formula</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in-delay">
            A fórmula avançada que combina os melhores nutrientes para fortalecer 
            sua imunidade, aumentar sua energia e melhorar seu bem-estar geral.
          </p>

          {/* Benefits list */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 text-primary-foreground/90 animate-fade-in-delay">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Mais Energia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Imunidade Fortalecida</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span>Foco Mental</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay">
            <a href="#comprar" className="btn-cta group">
              Quero Experimentar Agora
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#beneficios" className="btn-outline-hero">
              Conhecer Benefícios
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10 animate-fade-in-delay">
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">+50.000</div>
                <div className="text-sm text-primary-foreground/70">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">4.9/5</div>
                <div className="text-sm text-primary-foreground/70">Avaliação Média</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">98%</div>
                <div className="text-sm text-primary-foreground/70">Recomendariam</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

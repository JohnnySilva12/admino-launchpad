import { ArrowRight, Check, ShieldCheck, Truck, RefreshCcw } from "lucide-react";

const guarantees = [
  { icon: ShieldCheck, text: "Garantia de 30 dias" },
  { icon: Truck, text: "Frete grátis Brasil" },
  { icon: RefreshCcw, text: "Devolução sem burocracia" },
];

const CTA = () => {
  return (
    <section id="comprar" className="hero-gradient py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Comece Sua Transformação Hoje
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Não espere mais para sentir a diferença. Milhares já transformaram sua 
            saúde com Admino Advanced Formula.
          </p>

          {/* Price section */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 mb-8 max-w-xl mx-auto">
            <div className="text-primary-foreground/70 text-lg mb-2">Oferta Especial</div>
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-2xl text-primary-foreground/50 line-through">R$ 297,00</span>
              <span className="text-5xl font-bold text-secondary">R$ 197,00</span>
            </div>
            <p className="text-primary-foreground/70 mb-6">ou 12x de R$ 19,67 sem juros</p>
            
            {/* Benefits checklist */}
            <div className="space-y-3 text-left mb-8">
              {[
                "Fórmula exclusiva com 23 nutrientes",
                "Suprimento para 30 dias",
                "Resultados visíveis em até 14 dias",
                "Bônus: Guia de Alimentação Saudável",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 text-primary-foreground">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <a href="#" className="btn-cta w-full group">
              Garantir Minha Oferta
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

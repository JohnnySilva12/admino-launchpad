import { Zap, Shield, Brain, Heart, Leaf, Sun } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Energia Duradoura",
    description: "Sinta-se mais disposto durante todo o dia com nossa fórmula de liberação gradual.",
  },
  {
    icon: Shield,
    title: "Sistema Imunológico",
    description: "Fortalece suas defesas naturais com vitaminas e minerais essenciais.",
  },
  {
    icon: Brain,
    title: "Clareza Mental",
    description: "Melhore seu foco e concentração para um desempenho cognitivo superior.",
  },
  {
    icon: Heart,
    title: "Saúde Cardiovascular",
    description: "Nutrientes que apoiam a saúde do seu coração e circulação.",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Ingredientes de origem natural, sem aditivos artificiais ou conservantes.",
  },
  {
    icon: Sun,
    title: "Bem-estar Geral",
    description: "Uma sensação de vitalidade e disposição que transforma seu dia a dia.",
  },
];

const Benefits = () => {
  return (
    <section id="beneficios" className="section-gradient py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Por que escolher Admino?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Benefícios que Você Sente
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nossa fórmula exclusiva foi desenvolvida para proporcionar resultados 
            reais que você percebe no seu dia a dia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card-benefit group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <benefit.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

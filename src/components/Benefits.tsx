import { Zap, Shield, Brain, Heart, Leaf, Sun } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Lasting Energy",
    description: "Feel more energized throughout the day with our gradual-release formula.",
  },
  {
    icon: Shield,
    title: "Immune System",
    description: "Strengthens your natural defenses with essential vitamins and minerals.",
  },
  {
    icon: Brain,
    title: "Mental Clarity",
    description: "Improve your focus and concentration for superior cognitive performance.",
  },
  {
    icon: Heart,
    title: "Cardiovascular Health",
    description: "Nutrients that support your heart health and circulation.",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Naturally sourced ingredients with no artificial additives or preservatives.",
  },
  {
    icon: Sun,
    title: "Overall Well-being",
    description: "A sense of vitality and energy that transforms your daily life.",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className="section-gradient py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Why Choose Admino?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Benefits You Can Feel
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our exclusive formula was developed to deliver real results 
            that you notice in your daily life.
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

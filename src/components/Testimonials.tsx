import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    location: "São Paulo, SP",
    rating: 5,
    text: "Depois de 2 semanas usando Admino, minha disposição mudou completamente. Acordo com energia e mantenho o foco o dia todo. Recomendo demais!",
    avatar: "M",
  },
  {
    name: "Carlos Santos",
    location: "Rio de Janeiro, RJ",
    rating: 5,
    text: "Como empresário, preciso estar sempre em alta performance. Admino me ajuda a manter a clareza mental e energia que preciso para liderar minha equipe.",
    avatar: "C",
  },
  {
    name: "Ana Oliveira",
    location: "Belo Horizonte, MG",
    rating: 5,
    text: "Eu era muito cética, mas os resultados falam por si. Minha imunidade melhorou muito e não fico mais gripada toda hora como antes.",
    avatar: "A",
  },
  {
    name: "Roberto Lima",
    location: "Curitiba, PR",
    rating: 5,
    text: "Tenho 58 anos e Admino me devolveu a vitalidade que eu achava que tinha perdido. Minha esposa também começou a tomar e está amando.",
    avatar: "R",
  },
  {
    name: "Juliana Costa",
    location: "Salvador, BA",
    rating: 5,
    text: "O melhor suplemento que já usei! A fórmula realmente funciona e a diferença na minha qualidade de vida é impressionante.",
    avatar: "J",
  },
  {
    name: "Fernando Souza",
    location: "Porto Alegre, RS",
    rating: 5,
    text: "Comprei para testar e já estou no terceiro frasco. A diferença na minha energia durante os treinos é absurda. Super recomendo!",
    avatar: "F",
  },
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Depoimentos Reais
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Milhares de pessoas já transformaram sua saúde com Admino Advanced Formula. 
            Veja o que elas têm a dizer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-testimonial relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

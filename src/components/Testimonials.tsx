import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mary Smith",
    location: "New York, NY",
    rating: 5,
    text: "After 2 weeks of using Admino, my energy completely changed. I wake up energized and stay focused all day. Highly recommend!",
    avatar: "M",
  },
  {
    name: "Charles Williams",
    location: "Los Angeles, CA",
    rating: 5,
    text: "As a business owner, I need to always be at peak performance. Admino helps me maintain the mental clarity and energy I need to lead my team.",
    avatar: "C",
  },
  {
    name: "Anna Johnson",
    location: "Chicago, IL",
    rating: 5,
    text: "I was very skeptical, but the results speak for themselves. My immunity has improved so much and I no longer get sick all the time like before.",
    avatar: "A",
  },
  {
    name: "Robert Davis",
    location: "Miami, FL",
    rating: 5,
    text: "I'm 58 years old and Admino gave me back the vitality I thought I had lost. My wife also started taking it and she loves it.",
    avatar: "R",
  },
  {
    name: "Julia Miller",
    location: "Seattle, WA",
    rating: 5,
    text: "The best supplement I've ever used! The formula really works and the difference in my quality of life is impressive.",
    avatar: "J",
  },
  {
    name: "Fernando Garcia",
    location: "Houston, TX",
    rating: 5,
    text: "I bought it to try and I'm already on my third bottle. The difference in my energy during workouts is amazing. Super recommend!",
    avatar: "F",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            Real Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thousands of people have already transformed their health with Admino Advanced Formula. 
            See what they have to say.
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

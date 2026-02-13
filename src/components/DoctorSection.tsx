import drFrank from "@/assets/dr-frank.webp";

const DoctorSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-foreground text-center mb-16">
          Meet Dr. Frank Shallenberger
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              With over 40 years of clinical practice, Dr. Frank Shallenberger is a world-renowned pioneer in anti-aging and vital health. He developed the Advanced Amino Formula specifically for his patients who struggled to maintain strength and energy through traditional protein sources.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src={drFrank}
              alt="Dr. Frank Shallenberger"
              className="w-full max-w-sm rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;

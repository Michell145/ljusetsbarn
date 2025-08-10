import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative bg-gradient-warm py-20 px-4">
      <div className="container mx-auto text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
            Kristna presenter som 
            <span className="text-primary"> berör hjärtat</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed px-4">
            Upptäck vårt vackra sortiment av personaliserade Biblor, dopgåvor 
            och kristna presenter som skapar minnen för livet.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-elegant w-full sm:w-auto">
              Handla nu
            </Button>
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 w-full sm:w-auto">
              Se våra kategorier
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
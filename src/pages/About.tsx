import { Link } from "react-router-dom";
import { Heart, Award, Users, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header activeCategory="alla" onCategoryChange={() => {}} />
      
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src="/lovable-uploads/b8ec4603-9d30-4957-b031-c849c1c811b4.png" 
              alt="Ljusets Barn Logo" 
              className="h-20 w-20 object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Om <span className="text-primary">Ljusets Barn</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Vi tror på kraften i personliga presenter som berör hjärtat och skapar 
            bestående minnen för livets viktigaste stunder.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Vår historia</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ljusets Barn grundades 2017 av Hilma Issa, En person som delade 
              passionen för vackra kristna presenter och betydelsen av tro i vardagen. 
              Allt började med en idé om att hjälpa de fattiga i mellan östern. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Idag hjälper vi familjer över hela Sverige att fira livets viktiga milstolpar 
              med personaliserade biblor, dopgåvor och kristna presenter som bärs vidare 
              från generation till generation. Varje produkt skapas med kärlek och omsorg 
              för att bli ett värdefullt minne.
            </p>
          </div>
          
          <div className="space-y-4">
            <img 
              src="/lovable-uploads/8e2fe789-62c7-4512-8a4e-01045caebcd1.png" 
              alt="Familj vid dop" 
              className="w-full h-64 object-cover rounded-lg shadow-soft"
            />
            <p className="text-sm text-muted-foreground italic text-center">
              En familj firar sitt barns dop med våra personliga presenter
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Våra värderingar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-border">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Kärlek</h3>
                <p className="text-sm text-muted-foreground">
                  Varje produkt skapas med kärlek och omsorg för att bli något alldeles särskilt.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Kvalitet</h3>
                <p className="text-sm text-muted-foreground">
                  Vi använder endast de bästa materialen för att säkerställa livslång hållbarhet.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Familj</h3>
                <p className="text-sm text-muted-foreground">
                  Vi förstår familjens betydelse och skapar presenter som förenar generationer.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Personlighet</h3>
                <p className="text-sm text-muted-foreground">
                  Varje present görs unik genom personalisering som speglar mottagaren.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-secondary/30 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Möt vårt team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">H</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Hilma issa</h3>
              <p className="text-muted-foreground mb-2">Grundare & VD</p>
              <p className="text-sm text-muted-foreground">
                Marias passion för vackra kristna presenter och personlig service 
                driver företagets vision framåt.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">M</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Michell issa</h3>
              <p className="text-muted-foreground mb-2">Webb utvecklare</p>
              <p className="text-sm text-muted-foreground">
               Michell ansvarar för hemsidans utveckling och uppdateringar.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Har du frågor om våra produkter?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Vi hjälper gärna dig att hitta den perfekta presenten för ditt särskilda tillfälle.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gradient-primary text-primary-foreground hover:opacity-90 h-10 px-8 shadow-elegant"
          >
            Kontakta oss
          </Link>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
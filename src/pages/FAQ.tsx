import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "Hur lång tid tar det att få min personaliserade produkt?",
    answer: "Personaliserade produkter tar vanligtvis 3-5 arbetsdagar extra att producera efter att vi mottagit din beställning. Därefter tillkommer leveranstid som vanligtvis är 2-3 arbetsdagar inom Sverige.",
    category: "Beställning & Leverans"
  },
  {
    id: 2,
    question: "Vilka teckensnitt och färger kan jag välja för personaliseringen?",
    answer: "Vi erbjuder flera eleganta teckensnitt som passar olika stilar - från klassiska till moderna. Färgerna varierar beroende på produkt, men vi har alltid guld, silver och svart tillgängligt. Kontakta oss för att se alla alternativ för din specifika produkt.",
    category: "Personalisering"
  },
  {
    id: 3,
    question: "Kan jag returnera en personaliserad produkt?",
    answer: "Personaliserade produkter kan endast returneras om det finns ett fel i produktionen eller om produkten anlände skadad. Kontakta oss inom 7 dagar så löser vi problemet omgående.",
    category: "Retur & Reklamation"
  },
  {
    id: 4,
    question: "Vilka betalningsmetoder accepterar ni?",
    answer: "Vi accepterar alla större kreditkort (Visa, Mastercard), Swish, Klarna (delbetalning och faktura) samt bankgiro. För företagskunder erbjuder vi också faktura med 30 dagars betalningstid.",
    category: "Betalning"
  },
  {
    id: 5,
    question: "Hur vet jag att min text blir rätt stavad?",
    answer: "Vi skickar alltid en digital förhandsvisning via e-post innan vi påbörjar produktionen. Du måste godkänna förhandsvisningen innan vi fortsätter, så du kan vara säker på att allt blir precis som du vill ha det.",
    category: "Personalisering"
  },
  {
    id: 6,
    question: "Skickar ni presentförpackningar?",
    answer: "Ja! Alla våra produkter kommer i vackra presentförpackningar utan extra kostnad. Vi kan också lägga till ett personligt meddelande på begäran.",
    category: "Presentförpackning"
  },
  {
    id: 7,
    question: "Kan jag spåra min beställning?",
    answer: "Ja, så fort din beställning skickas får du ett e-postmeddelande med spårningsinformation. Du kan följa ditt paket hela vägen till din dörr.",
    category: "Beställning & Leverans"
  },
  {
    id: 8,
    question: "Vad händer om jag inte är hemma när paketet levereras?",
    answer: "Om du inte är hemma lämnas paketet hos närmaste utlämningsställe (Postnord, ICA, Coop etc.). Du får ett SMS med information om var du kan hämta ditt paket.",
    category: "Beställning & Leverans"
  },
  {
    id: 9,
    question: "Kan jag beställa flera exemplar av samma design?",
    answer: "Absolut! När du beställer flera exemplar av samma design får du ofta en rabatt. Kontakta oss för prisinformation vid större beställningar (5+ exemplar).",
    category: "Beställning & Leverans"
  },
  {
    id: 10,
    question: "Vilka storlekar finns på era Biblor?",
    answer: "Vi erbjuder Biblor i flera storlekar: Ficktestamente (ca 10x7 cm), Standard (ca 20x13 cm) och Stor familjiebibel (ca 25x18 cm). Alla storlekar kan personaliseras enligt dina önskemål.",
    category: "Produktinformation"
  },
  {
    id: 11,
    question: "Är era produkter lämpliga för barn?",
    answer: "Ja! Vi har många produkter som är speciellt utformade för barn och bebisar. Alla våra textilier är gjorda av säkra, miljövänliga material som är lämpliga för känslig barnhud.",
    category: "Produktinformation"
  },
  {
    id: 12,
    question: "Kan jag ändra eller avbryta min beställning?",
    answer: "Du kan ändra eller avbryta din beställning kostnadsfritt inom 24 timmar efter att du lagt den, så länge produktionen inte har påbörjats. Kontakta oss så snart som möjligt.",
    category: "Beställning & Leverans"
  }
];

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("Alla");

  const categories = ["Alla", ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFAQs = activeCategory === "Alla" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeCategory="alla" onCategoryChange={() => {}} />
      
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Vanliga <span className="text-primary">frågor</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Här hittar du svar på de mest frekventa frågorna om våra produkter, 
            beställningar och personalisering.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? "bg-gradient-primary" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs.map((faq) => (
            <Card key={faq.id} className="border-border">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="ml-4">
                    {openItems.includes(faq.id) ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                
                {openItems.includes(faq.id) && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16 bg-gradient-warm rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Hittade du inte svar på din fråga?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Tveka inte att kontakta oss! Vi hjälper gärna dig med alla frågor 
            om våra produkter och tjänster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gradient-primary text-primary-foreground hover:opacity-90 h-10 px-6"
            >
              Kontakta oss
            </Link>
            <a 
              href="tel:08-123456789" 
              className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-6"
            >
              Ring oss: 08-123 456 78
            </a>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default FAQ;
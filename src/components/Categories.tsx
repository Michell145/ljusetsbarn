import { Card, CardContent } from "@/components/ui/card";
import { Book, Baby, GraduationCap, Gift } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Personliga Biblor",
    description: "Vackra Biblor med personlig gravyr",
    icon: Book,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 2,
    name: "Dop & Konfirmation", 
    description: "Minnen för livets viktiga stunder",
    icon: Baby,
    color: "bg-green-100 text-green-600"
  },
  {
    id: 3,
    name: "Student & Examen",
    description: "Fira framgång och nya början",
    icon: GraduationCap,
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: 4,
    name: "Kristna Gåvor",
    description: "Inspirerande presenter för alla",
    icon: Gift,
    color: "bg-orange-100 text-orange-600"
  }
];

const Categories = () => {
  return (
    <section className="py-12 sm:py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
            Våra kategorier
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            Utforska vårt sortiment av kristna presenter och böcker
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-card border-border">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${category.color} flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
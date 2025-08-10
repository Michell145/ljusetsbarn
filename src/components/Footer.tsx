import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo och beskrivning */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/b8ec4603-9d30-4957-b031-c849c1c811b4.png" 
                alt="Ljusets Barn Logo" 
                className="h-12 w-12 object-contain"
              />
              <h3 className="text-xl font-bold text-primary">LJUSETS BARN</h3>
            </div>
            <p className="text-muted-foreground">
              Vi erbjuder vackra kristna presenter och personaliserade Biblor 
              som skapar bestående minnen för livets viktiga stunder.
            </p>
          </div>

          {/* Snabblänkar */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kategorier</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Personliga Biblor</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Dop & Konfirmation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Student & Examen</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Kristna Gåvor</a></li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Hem</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">Om oss</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Kontakt</Link></li>
              <li><Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors">Vanliga frågor</Link></li>
            </ul>
          </div>

          {/* Kontaktinfo */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@ljusetsbarn.se</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>08-123 456 78</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Stockholm, Sverige</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center">
            © 2025 Ljusets Barn. Gjord med <Heart className="h-4 w-4 mx-1 text-red-500" /> för att sprida kärlek och tro.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
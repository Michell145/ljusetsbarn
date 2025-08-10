import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Heart, Share2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const products = [
  {
    id: 1,
    name: "Personlig Bibel - Maria",
    price: "599 kr",
    image: "/lovable-uploads/2a0754d3-923d-418e-a987-db557ecc2342.png",
    category: "böcker",
    isPersonalized: true,
    description: "En vacker personlig bibel med elegant gravyr av namnet Maria. Perfekt som dopgåva eller konfirmationspresent. Biblarna är av hög kvalitet med guldsidor och hållbar inbindning.",
    features: ["Personlig gravyr", "Guldsidor", "Hållbar inbindning", "Presentförpackning ingår"]
  },
  {
    id: 2,
    name: "Bibeln för alla - Elyse med presentpåse",
    price: "449 kr",
    image: "/lovable-uploads/d1e25fac-6f89-4e98-a991-e8707e7dbbb3.png",
    category: "böcker",
    isPersonalized: true,
    description: "Modern bibel med personlig gravyr och elegant presentpåse. Perfekt för ungdomar och vuxna som vill ha en läsbar och tillgänglig bibelversion.",
    features: ["Modern språkversion", "Personlig gravyr", "Elegant presentpåse", "Lättläst typsnitt"]
  },
  {
    id: 3,
    name: "Broderad dophandduk - Adrian Koria",
    price: "299 kr",
    image: "/lovable-uploads/4930e8f7-65f2-43cd-9d46-e2450d3987ee.png",
    category: "dop",
    isPersonalized: true,
    description: "Mjuk dophandduk i premium bomull med vacker broderad text och datum. Ett kärleksfullt minne från dopet som familjen kommer att värdera för alltid.",
    features: ["100% bomull", "Personlig brodyr", "Premium kvalitet", "Presentförpackning"]
  },
  {
    id: 4,
    name: "Dopljus och Bibel set - Angelo",
    price: "699 kr",
    image: "/lovable-uploads/d0b33667-c53b-475d-9a8e-52d492bffb5a.png",
    category: "dop",
    isPersonalized: true,
    description: "Komplett dopset med personligt ljus och bibel. Ljuset kan tändas på varje födelsedag och bibeln följer barnet genom livet.",
    features: ["Personligt dopljus", "Barnbibel", "Vacker presentförpackning", "Långbrinnande ljus"]
  },
  {
    id: 5,
    name: "Träbokstäver Student - Rebecca 2025",
    price: "399 kr",
    image: "/lovable-uploads/78720655-ff25-4cd8-ae2d-b46ff2b0762b.png",
    category: "personligt",
    isPersonalized: true,
    description: "Handskurna träbokstäver för studenten. Perfekt dekoration för studentfesten och som minne av den stora dagen.",
    features: ["Handskuret trä", "Personligt namn", "Examensdatum", "Hållbar finish"]
  },
  {
    id: 6,
    name: "Familje Bibel Set - Kaya familjen",
    price: "1299 kr",
    image: "/lovable-uploads/0517b698-7693-424f-acbb-5252dce46261.png",
    category: "böcker",
    isPersonalized: true,
    description: "Exklusivt familjeset med personliga biblor för hela familjen. Varje bibel är anpassad för sin läsare med personlig gravyr.",
    features: ["3 personliga biblor", "Familjenamn", "Olika versioner för olika åldrar", "Exklusiv presentlåda"]
  },
  {
    id: 7,
    name: "Dopklänning med personligt ljus",
    price: "899 kr",
    image: "/lovable-uploads/8e2fe789-62c7-4512-8a4e-01045caebcd1.png",
    category: "dop",
    isPersonalized: true,
    description: "Vacker dopklänning i finaste bomull tillsammans med personligt dopljus. Traditionell design som passar både pojkar och flickor.",
    features: ["Premium bomull", "Personligt ljus", "Unisex design", "Olika storlekar"]
  },
  {
    id: 8,
    name: "Minnesplakett - Till min gudfar Joseph",
    price: "549 kr",
    image: "/lovable-uploads/5404bc3d-2bc7-4f97-ae55-009d6091d1a1.png",
    category: "gåvor",
    isPersonalized: true,
    description: "En kärleksfull minnesplakett med personligt meddelande. Perfekt för att visa uppskattning till gudfäder, gudmödrar eller andra viktiga personer.",
    features: ["Personligt meddelande", "Högkvalitativt material", "Elegant design", "Redo att hänga upp"]
  },
  {
    id: 9,
    name: "Mjuk dopkanin - Vit",
    price: "199 kr",
    image: "/lovable-uploads/f5d0350a-6365-497f-bdd4-1d8cd7f4105e.png",
    category: "gåvor",
    isPersonalized: false,
    description: "Mjuk och gosig dopkanin i ren vit färg. Perfekt följeslagare för det lilla barnet och en vacker symbol för renhet och oskuld.",
    features: ["Mjukt material", "Säker för bebisar", "Tvättbar", "Tidlös design"]
  }
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === parseInt(id || "0"));

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header activeCategory="alla" onCategoryChange={() => {}} />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Produkten hittades inte</h1>
          <Button onClick={() => navigate("/")}>Tillbaka till startsidan</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header activeCategory="alla" onCategoryChange={() => {}} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="mb-6 p-0 h-auto text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Tillbaka till produkter
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-[500px] object-cover rounded-lg shadow-soft"
              />
              {product.isPersonalized && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  Personlig
                </Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="text-sm text-muted-foreground uppercase tracking-wide">
                {product.category === 'böcker' && 'Biblor & Böcker'}
                {product.category === 'dop' && 'Dop & Konfirmation'}
                {product.category === 'personligt' && 'Personligt'}
                {product.category === 'gåvor' && 'Kristna Gåvor'}
              </span>
              <h1 className="text-3xl font-bold text-foreground mt-2 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-primary">
                  {product.price}
                </span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">(24 recensioner)</span>
                </div>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Features */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Produktegenskaper</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex space-x-4">
                <Button size="lg" className="flex-1 bg-gradient-primary hover:opacity-90">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Lägg i varukorg
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
              
              <Button variant="outline" size="lg" className="w-full">
                Köp nu med Klarna
              </Button>
            </div>

            {/* Delivery Info */}
            <Card className="bg-secondary/30">
              <CardContent className="p-4">
                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Leveranstid:</span>
                    <span className="font-medium">2-5 arbetsdagar</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fri frakt:</span>
                    <span className="font-medium">Vid köp över 500 kr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Retur:</span>
                    <span className="font-medium">30 dagars öppet köp</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;
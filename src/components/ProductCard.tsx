import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cartContext";

export interface Product {
 id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category: string;
  isPersonalized?: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case "böcker": return "Biblor & Böcker";
      case "dop": return "Dop & Konfirmation";
      case "personligt": return "Personligt";
      case "gåvor": return "Kristna Gåvor";
      default: return category;
    }
  };

  return (
    <Card 
      className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 bg-card border-border cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <CardContent className="p-0">
        {/* Produktbild */}
        <div className="relative overflow-hidden rounded-t-lg bg-muted">
          {!imageLoaded && !imageError && (
            <div className="w-full h-48 sm:h-56 md:h-64 bg-muted animate-pulse flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Laddar...</span>
            </div>
          )}
          {imageError ? (
            <div className="w-full h-48 sm:h-56 md:h-64 bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Bild saknas</span>
            </div>
          ) : (
            <img 
              src={product.image} 
              alt={product.name}
              className={`w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
          {product.isPersonalized && (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
              Personlig
            </div>
          )}
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/80 hover:bg-white text-foreground opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 sm:w-10 sm:h-10"
            onClick={(e) => e.stopPropagation()}
          >
            <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>
        </div>
        
        {/* Produktinfo */}
        <div className="p-3 sm:p-4">
          <div className="mb-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              {getCategoryDisplayName(product.category)}
            </span>
          </div>
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 text-sm sm:text-base">
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <span className="text-base sm:text-lg font-bold text-primary">
              {product.price}
            </span>
            <Button 
              size="sm" 
              className="bg-gradient-primary hover:opacity-90 text-xs sm:text-sm"
              onClick={(e) => {
                e.stopPropagation();
                addToCart({ ...product, quantity: 1 });
              }}
            >
              <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              <span className="hidden sm:inline">Köp</span>
              <span className="sm:hidden">+</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

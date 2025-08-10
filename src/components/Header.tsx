import { ShoppingCart, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/lib/cartContext";



interface HeaderProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSearch?: (searchTerm: string) => void;
  searchTerm?: string;
}

const Header = ({ activeCategory, onCategoryChange, onSearch, searchTerm = "" }: HeaderProps) => {
  const { cart } = useCart();
const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigate = useNavigate();
  const location = useLocation();
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const handleNavigation = (category: string) => {
    if (category === 'alla') {
      navigate('/');
    } else {
      navigate(`/${category}`);
    }
    onCategoryChange(category);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(localSearchTerm.trim())}`);
    }
  };
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="/lovable-uploads/b8ec4603-9d30-4957-b031-c849c1c811b4.png" 
              alt="Ljusets Barn Logo" 
              className="h-16 w-16 object-contain"
            />
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold text-primary">LJUSETS BARN</h1>
              <p className="text-sm text-muted-foreground">Kristna presenter & böcker</p>
            </div>
          </div>

          {/* Search bar - hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                type="search" 
                placeholder="Sök produkter..." 
                className="pl-10 bg-secondary/50"
                value={localSearchTerm}
                onChange={handleSearchChange}
              />
            </form>
          </div>

          {/* Navigation and Cart */}
          <div className="flex items-center space-x-4">
            <nav className="hidden lg:flex items-center space-x-6">
              <button 
                onClick={() => handleNavigation('alla')}
                className={`transition-colors ${
                  location.pathname === '/' 
                    ? 'text-primary font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Alla
              </button>
              <button 
                onClick={() => handleNavigation('böcker')}
                className={`transition-colors ${
                  location.pathname === '/böcker' 
                    ? 'text-primary font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Böcker
              </button>
              <button 
                onClick={() => handleNavigation('dop')}
                className={`transition-colors ${
                  location.pathname === '/dop' 
                    ? 'text-primary font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Dop & Konfirmation
              </button>
              <button 
                onClick={() => handleNavigation('personligt')}
                className={`transition-colors ${
                  location.pathname === '/personligt' 
                    ? 'text-primary font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Personligt
              </button>
              <button 
                onClick={() => handleNavigation('gåvor')}
                className={`transition-colors ${
                  location.pathname === '/gåvor' 
                    ? 'text-primary font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Gåvor
              </button>
            </nav>
            <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => navigate("/cart")} // 👈 skickar användaren till varukorgen
                >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cartCount}
                 </span>
            </Button>

            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Kategorier</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input 
                      type="search" 
                      placeholder="Sök produkter..." 
                      className="pl-10"
                      value={localSearchTerm}
                      onChange={handleSearchChange}
                    />
                  </form>
                  
                  {/* Mobile Navigation */}
                  <nav className="space-y-2">
                    <button 
                      onClick={() => handleNavigation('alla')}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        location.pathname === '/' 
                          ? 'bg-primary text-primary-foreground font-semibold' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      Alla
                    </button>
                    <button 
                      onClick={() => handleNavigation('böcker')}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        location.pathname === '/böcker' 
                          ? 'bg-primary text-primary-foreground font-semibold' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      Böcker
                    </button>
                    <button 
                      onClick={() => handleNavigation('dop')}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        location.pathname === '/dop' 
                          ? 'bg-primary text-primary-foreground font-semibold' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      Dop & Konfirmation
                    </button>
                    <button 
                      onClick={() => handleNavigation('personligt')}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        location.pathname === '/personligt' 
                          ? 'bg-primary text-primary-foreground font-semibold' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      Personligt
                    </button>
                    <button 
                      onClick={() => handleNavigation('gåvor')}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        location.pathname === '/gåvor' 
                          ? 'bg-primary text-primary-foreground font-semibold' 
                          : 'hover:bg-secondary'
                      }`}
                    >
                      Gåvor
                    </button>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
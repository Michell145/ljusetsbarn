import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<string>('alla');

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Scroll to products section
    const productsSection = document.querySelector('#products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory={activeCategory} 
        onCategoryChange={handleCategoryChange}
      />
      <Hero />
      <Categories />
      <div id="products">
        <ProductGrid activeCategory={activeCategory} />
      </div>
      <Footer />
    </div>
  );
};

export default Index;

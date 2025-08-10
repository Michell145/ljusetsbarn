import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useState } from "react";

const Personligt = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory="personligt" 
        onCategoryChange={() => {}} 
      />
      <ProductGrid activeCategory="personligt" />
      <Footer />
    </div>
  );
};

export default Personligt;
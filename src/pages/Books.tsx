import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useState } from "react";

const Books = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory="böcker" 
        onCategoryChange={() => {}} 
      />
      <ProductGrid activeCategory="böcker" />
      <Footer />
    </div>
  );
};

export default Books;
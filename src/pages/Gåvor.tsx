import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useState } from "react";

const Gåvor = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory="gåvor" 
        onCategoryChange={() => {}} 
      />
      <ProductGrid activeCategory="gåvor" />
      <Footer />
    </div>
  );
};

export default Gåvor;
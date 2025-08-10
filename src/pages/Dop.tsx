import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useState } from "react";

const Dop = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory="dop" 
        onCategoryChange={() => {}} 
      />
      <ProductGrid activeCategory="dop" />
      <Footer />
    </div>
  );
};

export default Dop;
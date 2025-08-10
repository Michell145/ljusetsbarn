import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";

const Search = () => {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeCategory="alla" 
        onCategoryChange={() => {}} 
        onSearch={setLocalSearchTerm}
        searchTerm={localSearchTerm}
      />
      <div className="py-16">
        <ProductGrid activeCategory="alla" searchTerm={searchTerm} />
      </div>
      <Footer />
    </div>
  );
};

export default Search;
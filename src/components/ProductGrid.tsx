import { Product } from "./ProductCard";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  activeCategory: string;
  searchTerm?: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Personlig Bibel - Maria",
    price: 599,
    image: "/lovable-uploads/2a0754d3-923d-418e-a987-db557ecc2342.png",
    category: "böcker",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "2",
    name: "Bibeln för alla - Elyse med presentpåse",
    price: 449,
    image: "/lovable-uploads/d1e25fac-6f89-4e98-a991-e8707e7dbbb3.png",
    category: "böcker",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "3",
    name: "Broderad dophandduk - Adrian Koria",
    price: 299,
    image: "/lovable-uploads/4930e8f7-65f2-43cd-9d46-e2450d3987ee.png",
    category: "dop",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "4",
    name: "Dopljus och Bibel set - Angelo",
    price: 699,
    image: "/lovable-uploads/d0b33667-c53b-475d-9a8e-52d492bffb5a.png",
    category: "dop",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "5",
    name: "Träbokstäver Student - Rebecca 2025",
    price: 399,
    image: "/lovable-uploads/78720655-ff25-4cd8-ae2d-b46ff2b0762b.png",
    category: "personligt",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "6",
    name: "Familje Bibel Set - Kaya familjen",
    price: 1299,
    image: "/lovable-uploads/0517b698-7693-424f-acbb-5252dce46261.png",
    category: "böcker",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "7",
    name: "Dopklänning med personligt ljus",
    price: 899,
    image: "/lovable-uploads/8e2fe789-62c7-4512-8a4e-01045caebcd1.png",
    category: "dop",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "8",
    name: "Minnesplakett - Till min gudfar Joseph",
    price: 549,
    image: "/lovable-uploads/5404bc3d-2bc7-4f97-ae55-009d6091d1a1.png",
    category: "gåvor",
    isPersonalized: true,
    quantity: 0
  },
  {
    id: "9",
    name: "Mjuk dopkanin - Vit",
    price: 199,
    image: "/lovable-uploads/f5d0350a-6365-497f-bdd4-1d8cd7f4105e.png",
    category: "gåvor",
    isPersonalized: false,
    quantity: 0
  },
];

const categoryTitles: Record<string, string> = {
  böcker: "Biblor & Böcker",
  dop: "Dop & Konfirmation",
  personligt: "Personliga Presenter",
  gåvor: "Kristna Gåvor",
};

const getCategoryTitle = (category: string) =>
  categoryTitles[category] || "Våra populära produkter";

const ProductGrid = ({ activeCategory, searchTerm = "" }: ProductGridProps) => {
  const trimmedSearchTerm = searchTerm.trim();

  let filteredProducts =
    activeCategory === "alla"
      ? products
      : products.filter((product) => product.category === activeCategory);

  if (trimmedSearchTerm) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmedSearchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(trimmedSearchTerm.toLowerCase())
    );
  }

  return (
    <section className="py-12 sm:py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
            {getCategoryTitle(activeCategory)}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            {trimmedSearchTerm
              ? `Sökresultat för "${trimmedSearchTerm}"`
              : activeCategory === "alla"
              ? "Personaliserade kristna presenter som skapar bestående minnen för dig och dina nära och kära."
              : `Upptäck vårt urval av ${getCategoryTitle(
                  activeCategory
                ).toLowerCase()}`}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{ ...product, quantity: 1 }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              {trimmedSearchTerm
                ? `Inga produkter hittades för "${trimmedSearchTerm}".`
                : "Inga produkter hittades i denna kategori."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;

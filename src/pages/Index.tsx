import { useEffect } from "react";
import Hero from "@/components/Hero";
import ProductCatalog from "@/components/ProductCatalog";

const Index = () => {
  
  useEffect(() => {
    let cartId = localStorage.getItem('cartId');

    if (!cartId) {
      cartId = `cart-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('cartId', cartId);
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Hero />
      <ProductCatalog />
    </main>
  );
};

export default Index;
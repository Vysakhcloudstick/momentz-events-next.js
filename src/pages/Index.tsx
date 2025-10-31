import { useEffect } from "react";
import Hero from "@/components/Hero";

const Index = () => {
  
  useEffect(() => {
    let cartId = localStorage.getItem('cartId');

    if (!cartId) {
      // Generate a unique ID: timestamp + random alphanumeric
      cartId = `cart-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('cartId', cartId);
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Hero />
    </main>
  );
};

export default Index;
"use client";
import { useEffect } from "react";
import Hero from "@/components/Hero";

const HomeClient = () => {
  useEffect(() => {
    let cartId = typeof window !== 'undefined' ? localStorage.getItem('cartId') : null;

    if (!cartId) {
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

export default HomeClient;

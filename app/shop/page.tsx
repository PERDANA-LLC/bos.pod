"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/printify");
        const json = await res.json();
        // Printify returns paginated data sometimes or data array?
        // API documentation says response is paginated but /products.json without params returns array in 'data' usually or just array? 
        // My mock returns { data: [] }. Let's assume structure.
        if (json.data) {
           setProducts(json.data);
        } else if (Array.isArray(json)) {
           setProducts(json);
        }
      } catch (e) {
        console.error("Failed to fetch products", e);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div className="container" style={{ marginTop: "2rem", marginBottom: "4rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>Shop</h1>
      {loading ? (
         <div style={{ textAlign: "center" }}>Loading products...</div>
      ) : (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
          gap: "2rem" 
        }}>
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

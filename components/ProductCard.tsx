"use client";

interface Product {
  id: string;
  title: string;
  images: { src: string }[];
  price: number; // usually in cents
}

import { useCart } from "@/components/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  // Mock price formatting if not provided correctly, usually Printify returns price in cents
  const price = (product.price / 100).toFixed(2);

  return (
    <div className="glass" style={{ 
      borderRadius: "var(--radius)", 
      overflow: "hidden", 
      transition: "transform 0.2s",
      display: "flex",
      flexDirection: "column",
      height: "100%"
    }}
    >
      <div style={{ height: "250px", overflow: "hidden", background: "#f1f5f9" }}>
        {/* Using standard img tag for simplicity with external URLs, usually explicit Next Image domains needed */}
        <img 
          src={product.images[0]?.src || "https://placehold.co/400"} 
          alt={product.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}>{product.title}</h3>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: "bold", fontSize: "1.2rem" }}>${price}</span>
          <button 
            className="btn btn-primary" 
            style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
            onClick={() => addToCart(product)}
          >
            Add +
          </button>
        </div>
      </div>
    </div>
  );
}

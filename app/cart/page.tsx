"use client";

import { useCart } from "@/components/CartContext";
import Link from "next/link";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, removeFromCart, totalPrice } = useCart();

  const formattedTotal = (totalPrice / 100).toFixed(2);

  return (
    <div className="container" style={{ marginTop: "2rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>Shopping Cart</h1>
      
      {items.length === 0 ? (
        <div className="glass" style={{ padding: "3rem", textAlign: "center", borderRadius: "var(--radius)" }}>
          <p style={{ marginBottom: "1rem", fontSize: "1.2rem" }}>Your cart is empty.</p>
          <Link href="/shop" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "1fr 300px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
             {items.map((item) => (
               <div key={item.id} className="glass" style={{ 
                 display: "flex", 
                 alignItems: "center", 
                 padding: "1rem", 
                 borderRadius: "var(--radius)",
                 border: "1px solid var(--border)"
               }}>
                 <img 
                   src={item.image || "https://placehold.co/100"} 
                   alt={item.title} 
                   style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "var(--radius)", marginRight: "1rem" }} 
                 />
                 <div style={{ flex: 1 }}>
                   <h3 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>{item.title}</h3>
                   <p style={{ opacity: 0.8 }}>Quantity: {item.quantity}</p>
                 </div>
                 <div style={{ textAlign: "right", marginRight: "1rem" }}>
                   <div style={{ fontWeight: "bold" }}>${((item.price * item.quantity)/100).toFixed(2)}</div>
                 </div>
                 <button 
                   onClick={() => removeFromCart(item.id)} 
                   className="btn btn-outline" 
                   style={{ padding: "0.5rem", color: "red", borderColor: "red" }}
                 >
                   <Trash2 size={16} />
                 </button>
               </div>
             ))}
          </div>
          
          <div className="glass" style={{ padding: "1.5rem", borderRadius: "var(--radius)", height: "fit-content" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Summary</h2>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", fontSize: "1.2rem", fontWeight: "bold" }}>
              <span>Total:</span>
              <span>${formattedTotal}</span>
            </div>
            <button className="btn btn-primary" style={{ width: "100%" }}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

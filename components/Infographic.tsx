"use client";

import { Cpu, Palette, Globe } from "lucide-react";

export default function Infographic() {
  const steps = [
    {
      icon: <Cpu size={40} />,
      title: "AI Analysis",
      desc: "Instant insights powered by Routeway AI.",
      color: "var(--primary)"
    },
    {
      icon: <Palette size={40} />,
      title: "Customization",
      desc: "Tailor your products with Printify.",
      color: "var(--secondary)"
    },
    {
      icon: <Globe size={40} />,
      title: "Global Reach",
      desc: "Deploy and connect with audiences worldwide.",
      color: "var(--accent)"
    }
  ];

  return (
    <section style={{ padding: "4rem 0" }}>
      <div className="container">
        <h2 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2.5rem" }}>How It Works</h2>
        
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: "2rem", 
          flexWrap: "wrap" 
        }}>
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="glass"
              style={{ 
                padding: "2rem", 
                borderRadius: "var(--radius)", 
                width: "300px",
                textAlign: "center",
                border: "1px solid var(--border)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ 
                color: step.color, 
                marginBottom: "1.5rem",
                display: "inline-flex",
                padding: "1rem",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)"
              }}>
                {step.icon}
              </div>
              <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>{step.title}</h3>
              <p style={{ opacity: 0.8 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

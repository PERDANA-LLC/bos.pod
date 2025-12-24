import Hero from "@/components/Hero";
import Infographic from "@/components/Infographic";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem", paddingBottom: "4rem" }}>
      <Hero />
      <Infographic />
      
      {/* Dashboard Preview / Quick Stats could go here */}
      <section className="container">
        <div className="glass" style={{ padding: "3rem", borderRadius: "var(--radius)", textAlign: "center" }}>
          <h2 style={{ marginBottom: "1rem" }}>Ready to Start?</h2>
          <p style={{ marginBottom: "2rem", opacity: 0.8 }}>Join thousands of creators managing their pods efficiently.</p>
          <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
             <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary)" }}>10k+</div>
                <div>Active Users</div>
             </div>
             <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--secondary)" }}>500+</div>
                <div>Integrations</div>
             </div>
             <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--accent)" }}>99.9%</div>
                <div>Uptime</div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

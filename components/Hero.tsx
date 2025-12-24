export default function Hero() {
  return (
    <section style={{ 
      padding: "6rem 0", 
      textAlign: "center", 
      background: "radial-gradient(circle at center, var(--primary) 0%, transparent 70%)",
      opacity: 0.9
    }}>
      <div className="container animate-fade-in">
        <h1 style={{ fontSize: "4rem", fontWeight: "800", marginBottom: "1.5rem", lineHeight: 1.1 }}>
          Create. Customize. <span style={{ color: "var(--accent)" }}>Connect.</span>
        </h1>
        <p style={{ fontSize: "1.25rem", opacity: 0.9, marginBottom: "2.5rem", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
          Experience the future of e-commerce with AI-driven insights and verified integrations.
          Manage your pod, analyze trends, and verify your impact all in one place.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button className="btn btn-primary" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
            Get Started
          </button>
          <button className="btn btn-outline" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

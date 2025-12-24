export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "2rem 0", marginTop: "auto" }} className="glass">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <p style={{ fontSize: "0.9rem", color: "var(--foreground)", opacity: 0.8 }}>
              &copy; {new Date().getFullYear()} Bos.Pod. All rights reserved.
            </p>
          </div>
          
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ fontSize: "0.9rem", opacity: 0.8 }}>Privacy Policy</a>
            <a href="#" style={{ fontSize: "0.9rem", opacity: 0.8 }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

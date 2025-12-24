import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="container" style={{ maxWidth: "400px", marginTop: "4rem" }}>
      <div className="glass" style={{ padding: "2rem", borderRadius: "var(--radius)" }}>
        <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Sign In</h1>
        <AuthForm type="signin" />
        <p style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.9rem" }}>
          Don't have an account? <Link href="/auth/signup" style={{ color: "var(--primary)" }}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

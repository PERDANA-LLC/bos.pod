import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="container" style={{ maxWidth: "400px", marginTop: "4rem" }}>
      <div className="glass" style={{ padding: "2rem", borderRadius: "var(--radius)" }}>
        <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Sign Up</h1>
        <AuthForm type="signup" />
        <p style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.9rem" }}>
          Already have an account? <Link href="/auth/signin" style={{ color: "var(--primary)" }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}

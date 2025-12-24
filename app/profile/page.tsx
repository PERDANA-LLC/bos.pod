"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/auth/signin");
      } else {
        setUser(session.user);
      }
      setLoading(false);
    };

    getUser();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/auth/signin");
  };

  if (loading) return <div className="container" style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;

  return (
    <div className="container" style={{ marginTop: "4rem" }}>
      <div className="glass" style={{ padding: "2rem", borderRadius: "var(--radius)", maxWidth: "600px", margin: "0 auto" }}>
        <h1 style={{ marginBottom: "2rem" }}>User Profile</h1>
        {user && (
          <div>
            <p style={{ marginBottom: "1rem" }}><strong>Email:</strong> {user.email}</p>
            <p style={{ marginBottom: "1rem" }}><strong>ID:</strong> {user.id}</p>
            <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
               <button onClick={handleSignOut} className="btn btn-outline">Sign Out</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

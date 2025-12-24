import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as requested for premium look
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bos.Pod - Elevate Your Experience",
  description: "Premium e-commerce and lifestyle platform integrated with AI.",
};

import { CartProvider } from "@/components/CartContext";
import AiChat from "@/components/AiChat";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <CartProvider>
          <Navbar />
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <AiChat />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

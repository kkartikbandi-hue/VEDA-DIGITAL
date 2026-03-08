import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import FloatingChatbot from "@/components/layout/FloatingChatbot";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter", 
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veda Digital | Automated Business Architecture",
  description: "High-performance, premium web ecosystem with autonomous support systems. The future of business is automated.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-black text-white`}
      >
        <Header />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <FloatingChatbot />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

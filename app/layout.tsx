import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as the primary font
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Webrix - AI Website Builder",
  description: "Generate production-ready websites with AI prompts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

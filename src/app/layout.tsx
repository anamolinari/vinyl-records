import type { Metadata } from "next";
import "./globals.css";
import "@/styles/fonts.css";

import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Vinyl Records — Ana Molinari",
  description: "Frontend Developer Case Study: Vinyl Records Catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Tanzania Tourism | Safaris, Kilimanjaro & Zanzibar",
    template: "%s | Tanzania Tourism",
  },
  description: "Discover Tanzania with safari tours, Kilimanjaro climbs and Zanzibar holidays.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

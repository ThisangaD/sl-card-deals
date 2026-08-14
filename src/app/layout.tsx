import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { CompareTray } from "@/components/CompareTray";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "CardStays — Sri Lanka Hotel Card Offers, Compared",
    template: "%s | CardStays",
  },
  description:
    "Compare hotel and travel offers from Sri Lankan banks in one place. Find the best card discount for your next stay.",
  openGraph: {
    title: "CardStays — Sri Lanka Hotel Card Offers, Compared",
    description: "Compare hotel offers from Sri Lankan banks in one place.",
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          <StoreProvider>
            <NavBar />
            <main className="min-h-[70vh] pb-16 sm:pb-0">{children}</main>
            <Footer />
            <MobileTabBar />
            <CompareTray />
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

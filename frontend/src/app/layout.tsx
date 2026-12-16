import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { NavbarMegaMenu } from "@/components/NavbarMegaMenu";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZARI & LOOM | Contemporary Pakistani Menswear & Womenswear",
  description:
    "Editorial Pakistani ready-to-wear and stitched essentials — 3-Piece Swiss Lawn, Embroidered Kurtas, Egyptian Cotton Shalwar Kameez, and Washed Linen Shirts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans">
        <NavbarMegaMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
}

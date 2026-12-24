import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SUVARNA ORCHARDS | Farm-Fresh Andhra Pradesh Mangoes",
  description:
    "Order GI-tagged Banganapalle, Ulavapadu Alphonso & Nuzvid Rasalu mangoes direct from our Andhra Pradesh farms. 100% carbide-free, naturally paddy-straw ripened.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#6E1423",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} bg-[#FAF6EE] text-[#1C0A0E] font-sans antialiased selection:bg-[#F59E0B] selection:text-[#1C0A0E]`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jost = Jost({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Lumina Beauty Lounge | Elegant Ladies Salon",
  description: "Bespoke bridal, hair, skin, and nail artistry. Experience unparalleled luxury in Colombo, Sri Lanka.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable}`}>
      <body className="antialiased bg-[#FAF7F2] text-[#1E1B18] font-sans">
        <BookingProvider>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
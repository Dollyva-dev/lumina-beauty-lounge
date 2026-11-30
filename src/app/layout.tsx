import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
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
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="antialiased bg-[#FAF7F2] text-[#1E1B18]">
        <BookingProvider>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
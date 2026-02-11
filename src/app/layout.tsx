import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const headingFont = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GoShah Premium Car Rentals | Luxury Car Rentals in Mumbai & Kalyan",
  description:
    "GoShah offers premium, transparent car rentals across Mumbai & Kalyan. Meticulously maintained fleet, 24/7 support, and instant WhatsApp booking.",
  openGraph: {
    title:
      "GoShah Premium Car Rentals – Luxury Car Rentals in Mumbai & Kalyan",
    description:
      "Premium vehicles, transparent pricing, and 24/7 support. Experience luxury at every mile with GoShah Rental Cars.",
    type: "website",
  },
  metadataBase: new URL("https://goshah-rentals.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}


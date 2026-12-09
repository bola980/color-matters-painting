import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Color Matters Painting, Inc. | Residential & Commercial Painting in Marlborough, MA",
  description:
    "Flawless residential and commercial painting across MetroWest Massachusetts since 2006. 20 years, 3,000+ satisfied homeowners, BBB A+ accredited, 3-year workmanship warranty. 5.0 stars on Angi (152 reviews). Call or text (508) 215-6701 for a free estimate.",
  openGraph: {
    title: "Color Matters Painting, Inc. | Painting Across MetroWest Massachusetts",
    description:
      "Residential and commercial painting in Marlborough, MA since 2006. BBB A+ accredited, 3-year warranty, 5.0 stars on Angi.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF9F6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="bg-alabaster text-ink font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

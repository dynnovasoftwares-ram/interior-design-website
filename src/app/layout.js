
import "./globals.css";

import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.example.com"),

  title: {
    default: "Interior Design Studio | Thoughtful Spaces",
    template: "%s | Interior Design Studio",
  },

  description:
    "Discover thoughtful interior design solutions for apartments, villas and homes.",

  keywords: [
    "interior designers",
    "interior design studio",
    "residential interiors",
    "home renovation",
    "modular kitchen design",
  ],

  openGraph: {
    title: "Interior Design Studio | Thoughtful Spaces",
    description:
      "Creating beautiful, functional and timeless interior spaces.",
    type: "website",
    locale: "en_IN",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${sourceSerif.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import { Inter } from "next/font/google";

import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { Nunito } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});


/* import HeaderBand from "./components/HeaderBand";    */

export const metadata = {
  title: "Coastonia Technology Services | Engineering Better Platforms",
  description:
    "Technical leadership, platform engineering, cloud modernization, automation, and enterprise integration services.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className={inter.className}>
        <Nav />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

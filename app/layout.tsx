import type { Metadata } from "next";
import { Poppins, Rufina, Inknut_Antiqua, Roboto_Slab } from "next/font/google";
import "./globals.css";

const rufina = Rufina({
  variable: "--font-rufina",
  subsets: ["latin"],
  weight: "700"
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "500"
});

const inknutAntiqua = Inknut_Antiqua({
  variable: "--font-inknut",
  subsets: ["latin"],
  weight: "700"
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: "500"
});

export const metadata: Metadata = {
  title: "Rivo",
  description: "Fashion Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${rufina.variable} ${poppins.variable} ${inknutAntiqua.variable} ${robotoSlab.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

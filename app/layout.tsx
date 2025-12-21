import type { Metadata } from "next";
import { rufina, poppins, inknut, robotoSlab } from "./fonts";
import "./globals.css";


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
        className={`${rufina.className} ${poppins.className} ${inknut.className} ${robotoSlab.className}`}
      >
        {children}
      </body>
    </html>
  );
}

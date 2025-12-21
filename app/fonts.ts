import { Poppins, Rufina, Inknut_Antiqua, Roboto_Slab } from "next/font/google";

export const rufina = Rufina({
  variable: "--font-rufina",
  subsets: ["latin"],
  weight: "700"
});

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "500"
});

export const inknut = Inknut_Antiqua({
  variable: "--font-inknut",
  subsets: ["latin"],
  weight: "700"
});

export const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: "500"
});
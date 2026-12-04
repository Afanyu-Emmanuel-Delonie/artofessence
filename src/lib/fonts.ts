import { Cormorant_Garamond, Jost } from "next/font/google";

export const fontSerif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const fontSans = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

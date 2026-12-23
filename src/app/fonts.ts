import {
  Archivo,
  Fira_Code,
  Onest,
  Sofia_Sans,
  Sofia_Sans_Extra_Condensed,
  Sometype_Mono,
} from "next/font/google";

export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
export const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
export const sofia = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-sofia",
});
export const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-sofia-condensed",
});
export const sometype = Sometype_Mono({
  subsets: ["latin"],
  variable: "--font-sometype",
});
export const fira = Fira_Code({ subsets: ["latin"], variable: "--font-fira" });

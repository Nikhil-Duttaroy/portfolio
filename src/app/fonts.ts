import {
  Archivo,
  Fira_Code,
  Onest,
  Sofia_Sans,
  Sofia_Sans_Extra_Condensed,
  Sometype_Mono,
} from "next/font/google";

// Turbopack merges the pages' styles, so a font that preloads does so on every
// page. The front page uses two of these four, and the others are then ready for
// the view a visitor picks next.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
export const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
export const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-sofia-condensed",
});
export const sometype = Sometype_Mono({
  subsets: ["latin"],
  variable: "--font-sometype",
});

// These two load only when a page needs them.
export const sofia = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-sofia",
  preload: false,
});
export const fira = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  preload: false,
  // Until it arrives, a system monospace holds the same line breaks.
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Visited } from "@/components/motion/Visited";
import { NAME, SITE } from "@/content/share";
import "./globals.css";
import "./palettes.css";

// Each page describes itself with share(). Only what fits every page is here,
// because /original and missing pages inherit it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: NAME, template: `%s | ${NAME}` },
  twitter: { card: "summary_large_image" },
};

// For choosing colours while developing. Importing it behind this check keeps
// its code out of the built site.
const PalettePicker =
  process.env.NODE_ENV === "development"
    ? dynamic(() =>
        import("@/components/PalettePicker").then((file) => file.PalettePicker)
      )
    : null;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <Visited />
        {PalettePicker && <PalettePicker />}
        <GoogleAnalytics gaId={`${process.env.NEXT_PUBLIC_GA_ID}`} />
      </body>
    </html>
  );
}

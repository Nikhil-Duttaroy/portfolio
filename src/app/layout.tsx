import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Visited } from "@/components/motion/Visited";
import { PalettePicker } from "@/components/PalettePicker";
import { restorePalette } from "@/content/palettes";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script below changes the element before React sees it.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restorePalette }} />
      </head>
      <body className="antialiased">
        {children}
        <Visited />
        <PalettePicker />
        <GoogleAnalytics gaId={`${process.env.NEXT_PUBLIC_GA_ID}`} />
      </body>
    </html>
  );
}

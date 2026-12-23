import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Visited } from "@/components/motion/Visited";
import { PalettePicker } from "@/components/PalettePicker";
import { team } from "@/content/profile";
import { SITE, share } from "@/content/share";
import "./globals.css";
import "./palettes.css";

const title = "Nikhil Duttaroy, frontend engineer";
const description = `Frontend engineer at Juspay, leading a team of ${team} and picking up backend work too. Shoppable video, live streaming and expense apps.`;

export const metadata: Metadata = {
  ...share(title, description, "/"),
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | Nikhil Duttaroy" },
  twitter: { card: "summary_large_image" },
};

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
        {process.env.NODE_ENV === "development" && <PalettePicker />}
        <GoogleAnalytics gaId={`${process.env.NEXT_PUBLIC_GA_ID}`} />
      </body>
    </html>
  );
}

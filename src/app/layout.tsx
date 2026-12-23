import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const description =
  "Frontend engineer at Juspay, leading a team of 9–10 and picking up backend work too. Shoppable video, live streaming and expense apps.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nikhilduttaroy.netlify.app"),
  title: {
    default: "Nikhil Duttaroy, frontend engineer",
    template: "%s | Nikhil Duttaroy",
  },
  description,
  openGraph: {
    title: "Nikhil Duttaroy, frontend engineer",
    description,
    type: "website",
    url: "/",
    siteName: "Nikhil Duttaroy",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <GoogleAnalytics gaId={`${process.env.NEXT_PUBLIC_GA_ID}`} />
      </body>
    </html>
  );
}

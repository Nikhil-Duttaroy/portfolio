import type { Metadata } from "next";

export const SITE = "https://nikhilduttaroy.netlify.app";

/** Title, description and link preview for one page. Its preview picture is the
 *  opengraph-image.png next to the page. */
export function share(
  title: string,
  description: string,
  path: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: "Nikhil Duttaroy",
      locale: "en_IN",
    },
  };
}

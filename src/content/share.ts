import type { Metadata } from "next";

export const SITE = "https://nikhilduttaroy.netlify.app";
export const NAME = "Nikhil Duttaroy";

/** Title, description, official address and link preview for one page. Its
 *  preview picture is the opengraph-image.png next to the page. */
export function share(
  title: string,
  description: string,
  path: string
): Metadata {
  // The home page's title starts with the name. The others end with it, so a
  // shared link always says whose site it is.
  const full = title.startsWith(NAME) ? title : `${title} | ${NAME}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      type: "website",
      siteName: NAME,
      locale: "en_IN",
    },
  };
}

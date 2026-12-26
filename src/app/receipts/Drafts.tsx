import Image from "next/image";
import first from "../../../public/assets/FirstFrontPage.png";
import current from "../opengraph-image.png";
import styles from "./receipts.module.css";

// The second picture is the front page's own link preview, so there is only one
// file to take again when that page changes.
const DRAFTS = [
  {
    src: first,
    alt: "The first front page: four equal doors in orange, green, purple and grey, three of them with a line saying which skill made it",
    stamp: "Sent back",
    text: "The first front page",
  },
  {
    src: current,
    alt: "Today's front page: a wide door to my work with my portrait, next to a receipt and a picture in four qualities",
    stamp: "Kept",
    text: "The one I kept",
  },
];

/** The front page that was turned down, above the one that replaced it. */
export function Drafts() {
  return (
    <div className={styles.drafts}>
      {DRAFTS.map(({ src, alt, stamp, text }) => (
        <figure key={text}>
          <Image src={src} alt={alt} sizes="430px" />
          <b data-stamp={stamp} aria-hidden="true">
            {stamp}
          </b>
          <figcaption>{text}</figcaption>
        </figure>
      ))}
    </div>
  );
}

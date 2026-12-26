import Link from "next/link";
import { Morph } from "@/components/motion/Morph";
import type { PageHref } from "@/content/profile";

/** The ways in that aren't in the menu. */
export function Also({ here }: { here?: PageHref }) {
  const original = <Link href="/original">my previous portfolio</Link>;

  return (
    <>
      There&apos;s also{" "}
      {/* It grows into its page from the front page only. With the name on every
          page, the browser would pair the links up between any two of them. */}
      {here ? original : <Morph view="original">{original}</Morph>}, and{" "}
      {/* On the receipts themselves this has to be the browser's own link: with
          Next's, the page isn't told that the hash changed. */}
      {here === "/receipts" ? (
        <a href="#site">how this one was made</a>
      ) : (
        <Link href="/receipts#site">how this one was made</Link>
      )}
      .
    </>
  );
}

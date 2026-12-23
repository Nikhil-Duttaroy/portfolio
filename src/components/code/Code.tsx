import { Fragment } from "react";
import styles from "./code.module.css";

const COMMENT = /(\/\*\*[\s\S]*?\*\/|\/\/.*)/;

/** A file, shown as it is. Comments are set back a little, and `mark` is a
 *  piece of it to point at. */
export function Code({
  name,
  source,
  mark = "",
}: {
  name: string;
  source: string;
  mark?: string;
}) {
  return (
    <figure className={styles.code}>
      <figcaption>{name}</figcaption>
      <pre tabIndex={0} aria-label={name}>
        <code>
          {source.split(COMMENT).map((part, i) => {
            if (i % 2) return <i key={i}>{part}</i>;
            const [before, after] = mark ? part.split(mark) : [part];
            if (after === undefined) return part;
            return (
              <Fragment key={i}>
                {before}
                <mark>{mark}</mark>
                {after}
              </Fragment>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}

import styles from "./code.module.css";

/** A file, shown as it is. Comments are set back a little. */
export function Code({ name, source }: { name: string; source: string }) {
  return (
    <figure className={styles.code}>
      <figcaption>{name}</figcaption>
      <pre tabIndex={0} aria-label={name}>
        <code>
          {source.split(/(\/\*\*[\s\S]*?\*\/|\/\/.*)/).map((part, i) =>
            i % 2 ? <i key={i}>{part}</i> : part
          )}
        </code>
      </pre>
    </figure>
  );
}

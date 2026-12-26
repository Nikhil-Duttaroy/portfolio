/** Structured data for search engines. Visitors never see it. */
export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text in the data from closing the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

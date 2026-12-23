import { background, links, skills } from "./profile";
import { NAME, SITE } from "./share";

// What the site says about itself in schema.org's words, for search engines.
// It may only repeat facts that visitors can see on the pages.

const person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: NAME,
  url: SITE,
  image: `${SITE}/assets/Nikhil.jpeg`,
  jobTitle: "Frontend engineer",
  worksFor: { "@type": "Organization", name: "Juspay" },
  alumniOf: { "@type": "CollegeOrUniversity", name: background.school },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  knowsAbout: skills.flatMap(({ items }) => items.split(", ")),
  sameAs: [links.linkedin, links.github],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: NAME,
  alternateName: new URL(SITE).host,
  url: `${SITE}/`,
  author: { "@id": person["@id"] },
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [website, person],
};

export const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE}/profile`,
  isPartOf: { "@id": website["@id"] },
  mainEntity: person,
};

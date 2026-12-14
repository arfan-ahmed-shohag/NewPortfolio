import { site } from "@/data/site";
import { absoluteUrl, person } from "@/lib/seo";
import JsonLd from "./JsonLd";

/** Home page: whose site this is. */
export default function PersonJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            ...person,
            jobTitle: site.title,
            description: site.bio.short,
            image: absoluteUrl(site.photo),
            sameAs: Object.values(site.social),
          },
          {
            "@type": "WebSite",
            "@id": absoluteUrl("/#website"),
            name: site.name,
            url: absoluteUrl("/"),
            publisher: { "@id": person["@id"] },
          },
        ],
      }}
    />
  );
}

import { services } from "@/data/site";
import { absoluteUrl, person } from "@/lib/seo";
import JsonLd from "./JsonLd";

/** Services page: what is offered and by whom. */
export default function ServicesJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": services.map(({ id, title, description }) => ({
          "@type": "Service",
          "@id": absoluteUrl(`/services#${id}`),
          name: title,
          description,
          provider: person,
        })),
      }}
    />
  );
}

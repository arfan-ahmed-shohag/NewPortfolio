import JsonLd from "@/components/seo/JsonLd";
import type { CaseStudy } from "@/data/caseStudies";
import { absoluteUrl, person } from "@/lib/seo";

/** Project page: the work, who made it, and where the page sits on the site. */
export default function ProjectJsonLd({ study }: { study: CaseStudy }) {
  const { slug, title, summary, category, client, image, stack, liveUrl } = study;
  const url = absoluteUrl(`/projects/${slug}`);
  const crumbs = [
    { name: "Home", item: absoluteUrl("/") },
    { name: "Case studies", item: absoluteUrl("/projects") },
    { name: title, item: url },
  ];

  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            url,
            name: title,
            description: summary,
            genre: category,
            keywords: stack.join(", "),
            image,
            contributor: person,
            sourceOrganization: { "@type": "Organization", name: client, url: liveUrl ?? undefined },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((crumb, i) => ({
              "@type": "ListItem",
              position: i + 1,
              ...crumb,
            })),
          },
        ],
      }}
    />
  );
}

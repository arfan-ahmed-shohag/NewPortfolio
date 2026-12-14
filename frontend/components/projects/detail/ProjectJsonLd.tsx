import JsonLd from "@/components/seo/JsonLd";
import type { Project } from "@/lib/projects";
import { absoluteUrl, person } from "@/lib/seo";

/** Project page: the work, who made it, and where the page sits on the site. */
export default function ProjectJsonLd({ project }: { project: Project }) {
  const { slug, title, summary, category, client, image, stack, liveUrl, updatedAt } = project;
  const url = absoluteUrl(`/projects/${slug}`);
  const crumbs = [
    { name: "Home", item: absoluteUrl("/") },
    { name: "Projects", item: absoluteUrl("/projects") },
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
            keywords: stack.join(", ") || undefined,
            image: image ?? undefined,
            dateModified: updatedAt,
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

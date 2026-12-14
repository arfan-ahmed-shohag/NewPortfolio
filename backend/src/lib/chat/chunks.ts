import { Document } from '@langchain/core/documents';
import { profile } from './profile.js';

type IndexableProject = {
  slug: string; title: string; summary: string; client: string; role: string;
  challenge: string | null; solution: string | null; features: string[];
  category: { name: string }; company: { name: string } | null;
  projectTechnologies: { technology: { name: string } }[];
};


export const buildProjectChunks = (p: IndexableProject): Document[] => {
  const head = `Project: ${p.title} (${p.category.name})`;
  const meta = (section: string) => ({ type: 'project', slug: p.slug, section });
  const tech = p.projectTechnologies.map((t) => t.technology.name).join(', ');

  const parts = [
    { section: 'summary', text: `Client: ${p.client}\nCompany: ${p.company?.name ?? 'Freelance'}\nRole: ${p.role}\n${p.summary}` },
    { section: 'challenge', text: p.challenge ? `Challenge: ${p.challenge}` : '' },
    { section: 'solution', text: p.solution ? `Solution: ${p.solution}` : '' },
    { section: 'features', text: `Technologies: ${tech}\nFeatures:\n- ${p.features.join('\n- ')}` },
  ];

  return parts
    .filter((x) => x.text)
    .map((x) => new Document({ pageContent: `${head}\n${x.text}`, metadata: meta(x.section) }));
};

/** Bio, each job, skills and education, one chunk each. */
export const buildProfileChunks = (): Document[] => {
  const { name, title, location, bio, experience, skills, education } = profile;

  const jobs = experience.map((job) => ({
    section: 'experience',
    text: [
      `Experience: ${job.role} at ${job.company} (${job.type}), ${job.start} to ${job.end ?? 'present'}`,
      job.summary,
      ...job.highlights.map((line) => `- ${line}`),
      `Technologies: ${job.stack.join(', ')}`,
    ].join('\n'),
  }));
  const skillLines = skills.map((s) => `${s.title}: ${s.items.join(', ')}`);
  const degrees = education.map(
    (e) => `${e.degree}, ${e.school}, ${e.start} to ${e.end}`,
  );

  const parts = [
    { section: 'bio', text: [`${title}, ${location}`, ...bio].join('\n') },
    ...jobs,
    { section: 'skills', text: ['Skills:', ...skillLines].join('\n') },
    { section: 'education', text: ['Education:', ...degrees].join('\n') },
  ];

  return parts.map(
    ({ section, text }) =>
      new Document({
        pageContent: `${name}\n${text}`,
        metadata: { type: 'profile', section },
      }),
  );
};

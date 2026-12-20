import { content } from "../content/content.js";

export function getProjectSlugs() {
  return [
    ...content.en.projects.items,
    ...content.en.projects.oss.items,
  ].map((project) => project.slug);
}

export function getProject(slug, lang = "en") {
  const projects = [
    ...content[lang].projects.items,
    ...content[lang].projects.oss.items,
  ];
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) return null;

  return { ...project, ...project.caseStudy };
}

// Every public link of a project, in one place: some projects (Mitsy) have more than one.
export function getProjectLinks(project) {
  if (Array.isArray(project.links) && project.links.length > 0) return project.links;
  if (project.link) return [{ label: project.linkLabel || project.link, url: project.link }];
  return [];
}

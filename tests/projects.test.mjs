import test from "node:test";
import assert from "node:assert/strict";
import { content } from "../src/content/content.js";
import { getProject, getProjectSlugs } from "../src/lib/projects.js";

const expectedSlugs = [
  "mitsy",
  "naia",
  "vianova",
  "curriculos",
  "rust-pathtracer",
  "fio",
  "aimongus",
  "anondrop",
  "bananagit",
  "singr",
  "cdn",
  "url-shortener",
];
const removedSlugs = ["pend" + "encia", "onda"];

const getProjects = (locale) => [
  ...content[locale].projects.items,
  ...content[locale].projects.oss.items,
];

for (const locale of ["pt", "en"]) {
  test(`${locale} has complete case studies for all projects`, () => {
    const projects = getProjects(locale);
    const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

    assert.deepEqual(
      projects.map((project) => project.slug),
      expectedSlugs,
      `unexpected project slugs in ${locale}`,
    );
    assert.equal(projectsBySlug.size, expectedSlugs.length, `duplicate project slugs in ${locale}`);

    for (const slug of expectedSlugs) {
      const project = projectsBySlug.get(slug);
      assert.ok(project, `missing project "${slug}" in ${locale}`);
      assert.ok(project.category?.trim(), `${slug} is missing a category in ${locale}`);

      for (const field of ["problem", "approach", "outcome"]) {
        assert.ok(
          project.caseStudy?.[field]?.trim(),
          `${slug} is missing caseStudy.${field} in ${locale}`,
        );
      }

      assert.ok(
        Array.isArray(project.caseStudy?.decisions) && project.caseStudy.decisions.length > 0,
        `${slug} is missing case-study decisions in ${locale}`,
      );

      for (const decision of project.caseStudy.decisions) {
        assert.ok(
          decision.description?.trim() && (!decision.title || decision.title.trim()),
          `${slug} has an empty decision in ${locale}`,
        );
      }
    }

    for (const slug of removedSlugs) {
      assert.ok(!projectsBySlug.has(slug), `${slug} should not exist anymore in ${locale}`);
    }
  });
}

test("Portuguese and English expose the same project slugs", () => {
  assert.deepEqual(
    getProjects("pt").map((project) => project.slug),
    getProjects("en").map((project) => project.slug),
  );
});

test("featured projects are Mitsy, Naia and ViaNova, in order", () => {
  assert.deepEqual(
    content.en.projects.items.map((project) => project.slug),
    ["mitsy", "naia", "vianova"],
  );
  assert.deepEqual(
    content.pt.projects.items.map((project) => project.slug),
    ["mitsy", "naia", "vianova"],
  );
});

test("getProjectSlugs returns the 12 unique project slugs", () => {
  const slugs = getProjectSlugs();

  assert.deepEqual(slugs, expectedSlugs);
  assert.equal(new Set(slugs).size, 12);
});

test("getProject returns localized, merged case-study content", () => {
  const portugueseProject = getProject("mitsy", "pt");
  const englishProject = getProject("mitsy", "en");

  assert.equal(portugueseProject.name, "Mitsy");
  assert.equal(englishProject.name, "Mitsy");
  assert.equal(portugueseProject.category, content.pt.projects.items[0].category);
  assert.equal(portugueseProject.link, content.pt.projects.items[0].link);
  assert.equal(portugueseProject.problem, content.pt.projects.items[0].caseStudy.problem);
  assert.deepEqual(portugueseProject.decisions, content.pt.projects.items[0].caseStudy.decisions);
  assert.notEqual(portugueseProject.problem, englishProject.problem);
});

test("getProject returns null for an unknown slug", () => {
  assert.equal(getProject("not-a-project"), null);
});

test("every OSS project has a repository URL label in both locales", () => {
  for (const locale of ["pt", "en"]) {
    for (const project of content[locale].projects.oss.items) {
      assert.ok(
        project.linkLabel?.trim(),
        `${project.slug} is missing a repository URL label in ${locale}`,
      );
    }
  }
});

test("Mitsy exposes its two public links in both locales", () => {
  for (const locale of ["pt", "en"]) {
    const mitsy = content[locale].projects.items.find((project) => project.slug === "mitsy");
    assert.deepEqual(
      mitsy.links.map((link) => link.url),
      ["https://top.gg/bot/762476895202967563", "https://www.catarse.me/mitsy"],
    );
  }
});

test("both locales define the case-study path and return labels", () => {
  assert.equal(content.pt.projects.projectsPath, "~/projects");
  assert.equal(content.en.projects.projectsPath, "~/projects");
  assert.equal(content.pt.projects.backToProjects, "Voltar aos projetos");
  assert.equal(content.en.projects.backToProjects, "Back to projects");
});

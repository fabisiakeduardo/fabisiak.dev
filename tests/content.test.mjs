import test from "node:test";
import assert from "node:assert/strict";
import { content } from "../src/content/content.js";

const locales = ["pt", "en"];
const projects = (locale) => [...content[locale].projects.items, ...content[locale].projects.oss.items];

const sameKeys = (a, b, message) => assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort(), message);

function strings(value) {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

for (const locale of locales) {
  test(`${locale} has no em dash or en dash in visible copy`, () => {
    assert.deepEqual(
      strings(content[locale]).filter((text) => /[\u2013\u2014]/.test(text)),
      [],
    );
  });
}

test("pt and en expose the same keys", () => {
  const { pt, en } = content;
  sameKeys(pt, en, "locales");
  for (const key of ["nav", "hero", "terminal", "security", "meta", "stack", "notFound", "footer", "about", "blog"]) {
    sameKeys(pt[key], en[key], key);
  }
  assert.equal(pt.hero.facts.length, en.hero.facts.length);
  assert.equal(pt.stack.groups.length, en.stack.groups.length);
  assert.deepEqual(pt.security.shipped.map((item) => item.key), en.security.shipped.map((item) => item.key));
  assert.deepEqual(
    content.en.projects.items.map((project) => project.slug),
    content.pt.projects.items.map((project) => project.slug),
  );
  assert.deepEqual(
    content.en.projects.oss.items.map((project) => project.slug),
    content.pt.projects.oss.items.map((project) => project.slug),
  );
});

test("each locale has a short label for every stack group", () => {
  for (const locale of locales) {
    assert.equal(content[locale].stack.short.length, content[locale].stack.groups.length, locale);
  }
});

test("hero facts state 3 years of experience", () => {
  assert.ok(content.en.hero.facts.some((fact) => fact.value === "3 years"));
  assert.ok(content.pt.hero.facts.some((fact) => fact.value === "3 anos"));
});

test("metadata and hero subtitle are the reviewed texts", () => {
  assert.equal(
    content.en.meta.description,
    "Eduardo Enrique Fabisiak, backend-focused Software Engineer. Node.js, TypeScript, PostgreSQL, Redis, AWS and Docker. Remote work from Brazil.",
  );
  assert.equal(
    content.pt.meta.description,
    "Eduardo Enrique Fabisiak, engenheiro de software focado em backend. Node.js, TypeScript, PostgreSQL, Redis, AWS e Docker. Trabalho remoto.",
  );
  assert.equal(
    content.en.hero.role,
    "Backend-focused software engineer shipping REST APIs, payment flows, async queues and production infrastructure with Node.js, TypeScript and PostgreSQL.",
  );
  assert.equal(
    content.pt.hero.role,
    "Engenheiro de software focado em backend, desenvolvendo APIs REST, fluxos de pagamento, filas assíncronas e infraestrutura em produção com Node.js, TypeScript e PostgreSQL.",
  );
});

test("security links only point at projects that exist", () => {
  for (const locale of locales) {
    const slugs = projects(locale).map((project) => project.slug);
    for (const item of content[locale].security.shipped) {
      if (item.href.startsWith("/projects/")) {
        assert.ok(slugs.includes(item.href.split("/").pop()), `${locale} security link ${item.href}`);
      }
    }
  }
});

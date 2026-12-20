---
title: "How Naia started"
date: "2026-07-20"
excerpt: "How a bulk messaging tool built for a friend in 2023 turned into a full 2026 rewrite and a standalone OIDC identity platform. Why I ended up shutting down both Naia and ViaNova and publishing their code as open source."
tags: ["Naia", "Vianova", "SaaS"]
---

Naia started in 2023 as a practical favor. A friend needed a way to send bulk messages without doing everything by hand, so I built a first version. It worked well enough to pick up a few clients before I shifted my focus to independent contract work.

In 2026, I came back to the idea wanting to build it properly. I rewrote Naia as a TypeScript monorepo using Bun, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ and Redis. This time I separated the API, background worker and WhatsApp/Telegram session host into distinct services, added idempotency and transactional credit debits, and wrote integration tests for the core flows.

Because I was planning to build other SaaS tools around it, I pulled accounts, organizations, multi-tenant permissions and Stripe billing out into a separate OIDC Identity Provider called ViaNova. Naia relied on ViaNova for identity and access.

I deployed the 2026 version of Naia to production, and nothing happened: it did not gain users. Maintaining both projects without users made no sense, so I shut them down and open-sourced Naia and ViaNova on GitHub.

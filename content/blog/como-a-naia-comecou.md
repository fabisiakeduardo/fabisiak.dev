---
title: "Como a Naia começou"
date: "2026-07-20"
excerpt: "Como uma ferramenta de disparos criada para um amigo em 2023 virou uma reescrita completa em 2026 e uma plataforma própria de identidade OIDC. Por que decidi encerrar a Naia e a ViaNova e abrir o código dos dois projetos."
tags: ["Naia", "Vianova", "SaaS"]
---

A Naia começou em 2023 como um projeto prático para um amigo que precisava fazer disparos em massa sem depender de processo manual. Construí uma primeira versão que chegou a atender alguns clientes, antes de passar a focar nos meus projetos por contrato.

Em 2026, voltei à ideia com vontade de refazer tudo com mais estrutura. Reescrevi a Naia em um monorepo TypeScript com Bun, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ e Redis. Dessa vez, separei API, worker e session host do WhatsApp e Telegram em serviços distintos, implementei idempotência e débito transacional de créditos e adicionei testes de integração nos fluxos principais.

Como eu planejava criar outros produtos SaaS em seguida, extraí contas, organizações, permissões multi-tenant e cobrança com Stripe para uma plataforma separada de identidade OIDC chamada ViaNova, que passou a sustentar o acesso da Naia.

Coloquei a versão de 2026 da Naia em produção, mas ela não conquistou usuários. Manter os dois projetos sem usuários não fazia sentido, então decidi encerrar ambos e publicar o código da Naia e da ViaNova como open source no GitHub.

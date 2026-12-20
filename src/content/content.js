export const content = {
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      security: "Segurança",
      experience: "Experiência",
      stack: "Stack",
      blog: "Blog",
      contact: "Contato",
      skip: "pular para o conteúdo",
      label: "navegação principal",
      menu: "abrir menu",
      close: "fechar menu"
    },
    hero: {
      name: "Eduardo Fabisiak",
      role:
        "Engenheiro de software focado em backend, desenvolvendo APIs REST, fluxos de pagamento, filas assíncronas e infraestrutura em produção com Node.js, TypeScript e PostgreSQL.",
      ctaPrimary: "Ver os projetos",
      dragHint: "arraste pra girar",
      facts: [
        { label: "cargo", value: "Engenheiro de Software Backend" },
        { label: "local", value: "Rio Grande do Sul, Brasil" },
        { label: "fuso", value: "America/Sao_Paulo" },
        { label: "experiência", value: "3 anos" },
        { label: "idiomas", value: "Português (nativo), Inglês (profissional)" }
      ]
    },
    meta: {
      title: "Eduardo Enrique Fabisiak",
      description:
        "Eduardo Enrique Fabisiak, engenheiro de software focado em backend. Node.js, TypeScript, PostgreSQL, Redis, AWS e Docker. Trabalho remoto."
    },
    terminal: {
      host: "guest@fabisiak.dev",
      path: "~",
      welcome: "shell remota de fabisiak.dev. digita `help`.",
      placeholder: "digita um comando",
      quick: ["help", "whoami", "ls", "cat naia", "shield", "impact"],
      notFound: "comando não encontrado: {cmd}. tenta `help`.",
      helpTitle: "comandos disponíveis",
      help: [
        ["whoami", "quem sou eu"],
        ["ls", "lista os projetos"],
        ["cat <nome>", "resumo e stack de um projeto"],
        ["open <nome>", "abre o estudo de caso"],
        ["cd <seção>", "rola até uma seção da página"],
        ["shield", "estado do escudo"],
        ["impact", "dispara matéria no disco de acreção"],
        ["spin", "acelera a rotação do disco"],
        ["neofetch", "mostra a stack"],
        ["contact", "e-mail e redes"],
        ["lang pt|en", "troca o idioma"],
        ["history", "histórico da sessão"],
        ["clear", "limpa a tela"]
      ],
      whoami: [
        "eduardo fabisiak",
        "engenheiro de software focado em backend",
        "rio grande do sul, brasil. 3 anos de experiência."
      ],
      lsDir: "projetos/",
      lsHint: "clique em um projeto ou digite `cat <nome>` / `open <nome>`",
      openMissing: "qual projeto? `open naia`, por exemplo",
      openUnknown: "não achei esse projeto",
      catMissing: "qual projeto? `cat mitsy`, por exemplo",
      cdUsage: "seções: about, projects, security, experience, stack, blog, contact",
      cdOk: "indo para #{section}",
      cdUnknown: "seção não encontrada: {section}",
      spinOk: "impulso orbital aplicado.",
      historyEmpty: "nenhum comando executado ainda.",
      shield: "escudo: nominal",
      shieldCount: "{count} impactos absorvidos nesta sessão",
      shieldStudying: "estudando: segurança ofensiva e pentesting",
      impact: ["objeto na rota de colisão", "defletido. o escudo aguentou o tranco."],
      contactTitle: "contato",
      langOk: "idioma trocado para português",
      langUsage: "uso: lang pt | lang en",
      sudoDenied: "você não está no arquivo sudoers. esse incidente será reportado.",
      sudoGranted: ["permissão concedida", "abrindo seu e-mail"],
      sudoNiceTry: "boa tentativa.",
      neofetchRole: "cargo",
      neofetchBase: "base",
      role: "engenheiro de backend",
      base: "rio grande do sul, brasil"
    },
    projects: {
      heading: "Projetos",
      intro: "Produtos próprios construídos de ponta a ponta, do modelo de dados ao deploy.",
      caseStudyCta: "Ler estudo de caso",
      projectsPath: "~/projects",
      backToProjects: "Voltar aos projetos",
      contentsLabel: "conteúdo do estudo de caso",
      stackLabel: "stack",
      caseStudyLabels: { problem: "Problema", approach: "Abordagem", decisions: "Decisões", outcome: "Resultado" },
      items: [
        {
          name: "Mitsy",
          slug: "mitsy",
          category: "DISCORD · COMUNIDADE",
          description:
            "Bot de gerenciamento de comunidades no Discord com dashboard web em Vue.js que passou de 1.000 servidores e recebeu verificação oficial do Discord. Desenvolvido entre 2020 e 2023, evoluindo de Java para Node.js com serviços em gRPC e depois TypeScript com biblioteca própria de slash commands e PostgreSQL.",
          caseStudy: {
            problem:
              "Comunidades no Discord precisavam reunir moderação, configuração por servidor, perfis, badges, diversão e economia virtual em um só bot, com um dashboard web para facilitar o gerenciamento.",
            approach:
              "Construí e evoluí o bot e o painel em Vue.js ao longo de três anos, colaborando com uma comunidade de mais de 100 pessoas, mais de 10 moderadores, artistas e outro desenvolvedor. Conforme o produto cresceu, evoluí tanto a stack quanto a arquitetura, separando serviços com gRPC na fase em Node.js antes de migrar para TypeScript e PostgreSQL.",
            decisions: [
              {
                description:
                  "Evoluí a base de código em três etapas, saindo de Java para JavaScript com Discord.js e depois para TypeScript com Eris, buscando mais controle e segurança de tipos."
              },
              { description: "Criei uma biblioteca própria de slash commands diretamente sobre o Eris." },
              {
                description:
                  "Migrei o banco de dados de MongoDB para PostgreSQL para organizar configurações por servidor, perfis, badges e economia virtual."
              },
              {
                description:
                  "Durante a fase em Node.js do Mitsy (2020 a 2023), dividi o projeto em quatro serviços (API global, backend do bot do Discord, gerador de imagens e bot auxiliar do servidor de suporte do próprio Mitsy), usando gRPC para estruturar a comunicação entre a API global, o bot e o gerador de imagens."
              }
            ],
            outcome:
              "O Mitsy passou de 1.000 servidores e obteve a verificação oficial do Discord. Teve apoio inicial de 5 pessoas no Catarse e depois um plano premium, até ser encerrado em 2023 porque a receita não cobria os custos de operação."
          },
          stack: ["TypeScript", "Node.js", "gRPC", "Eris", "Vue.js", "PostgreSQL", "Java", "Discord.js", "MongoDB"],
          links: [
            { label: "top.gg/bot/762476895202967563", url: "https://top.gg/bot/762476895202967563" },
            { label: "catarse.me/mitsy", url: "https://www.catarse.me/mitsy" }
          ],
          motif: "field"
        },
        {
          name: "Naia",
          slug: "naia",
          description:
            "Plataforma open source multi-tenant para campanhas, agendamento, segmentação de contatos, automações e créditos no WhatsApp e Telegram. Desenvolvida em 2026 em monorepo TypeScript com Bun, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ e Redis.",
          caseStudy: {
            problem:
              "Depois de criar uma primeira versão de disparos em massa em 2023 que atendeu alguns clientes, quis refazer o produto com mais estrutura para suportar campanhas multi-tenant no WhatsApp e Telegram com filas confiáveis, sessões isoladas e cobrança exata de créditos.",
            approach:
              "Organizei a reescrita de 2026 em um monorepo TypeScript com Bun, Turborepo, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ, Redis, MinIO/S3, Baileys, GramJS e Docker, integrado ao ViaNova para identidade e acesso.",
            decisions: [
              {
                description:
                  "Separei API, worker e session host em serviços distintos para isolar as conexões persistentes de WhatsApp e Telegram do tráfego HTTP e do processamento das filas."
              },
              {
                description:
                  "Implementei entrega at-least-once com idempotência, recuperação de tarefas e débito de créditos na mesma transação do banco para evitar cobranças duplicadas ou perda de estado."
              },
              {
                description:
                  "Incluí testes de integração no monorepo para validar o fluxo de campanhas, filas e transações do banco."
              }
            ],
            outcome:
              "A versão de 2026 rodou em produção sem conquistar usuários, então decidi encerrar o projeto e abrir o código completo no GitHub em github.com/fabisiakeduardo/Naia."
          },
          stack: [
            "Bun",
            "Elysia",
            "TypeScript",
            "React",
            "TanStack Start",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "Redis",
            "Docker"
          ],
          link: "https://github.com/fabisiakeduardo/Naia",
          linkLabel: "github.com/fabisiakeduardo/Naia",
          motif: "broadcast",
          category: "SaaS · MENSAGERIA"
        },
        {
          name: "ViaNova",
          slug: "vianova",
          description:
            "Plataforma open source central de identidade OIDC e acesso multi-tenant criada para sustentar a camada de autenticação e cobrança da Naia e de outros produtos SaaS planejados. Feita em TypeScript com Bun, Elysia, TanStack Start, React, PostgreSQL, Drizzle ORM, BullMQ, MinIO, Stripe e Docker.",
          caseStudy: {
            problem:
              "Repetir cadastro, permissões por organização e cobrança em cada produto SaaS planejado gera código duplicado de autenticação e regras inconsistentes entre tenants.",
            approach:
              "Projetei o ViaNova em 2026 como núcleo central de identidade e acesso em um monorepo TypeScript com Bun, Elysia, TanStack Start, React, PostgreSQL, Drizzle ORM, BullMQ, MinIO, Stripe e Docker, atendendo a autenticação e autorização da Naia.",
            decisions: [
              {
                description:
                  "Implementei um Identity Provider OIDC completo com Authorization Code Flow, JWT, JWKS, introspecção de token, 2FA e gestão de sessões."
              },
              {
                description:
                  "Modelei usuários, organizações e permissões separadas por produto, aplicação e tenant, com tokens de serviço com escopos para chamadas entre serviços."
              },
              {
                description:
                  "Centralizei autenticação interna, envio de e-mails e cobrança com Stripe em um único serviço para evitar reimplementar assinaturas em cada produto."
              }
            ],
            outcome:
              "O ViaNova serviu como camada de identidade e acesso da Naia. Ao encerrar o projeto de 2026 sem clientes externos, publiquei o repositório como open source em github.com/fabisiakeduardo/ViaNova."
          },
          stack: [
            "Bun",
            "Elysia",
            "TypeScript",
            "TanStack Start",
            "React",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "OIDC",
            "Stripe",
            "Docker"
          ],
          link: "https://github.com/fabisiakeduardo/ViaNova",
          linkLabel: "github.com/fabisiakeduardo/ViaNova",
          motif: "orbit",
          category: "IDENTIDADE · BILLING"
        }
      ],
      oss: {
        heading: "Open source",
        intro: "Ferramentas que construí pra mim e publiquei pra qualquer um usar.",
        items: [
          {
            name: "Currículos",
            slug: "curriculos",
            category: "IA · PRODUTIVIDADE",
            description:
              "App Rails que gera currículos sob medida para cada vaga: extrai keywords da descrição, pontua o match e reescreve resumo e bullets. Assistente de chat, importação de PDF do LinkedIn e IA multi-provider (Ollama, OpenAI, Anthropic, Gemini).",
            caseStudy: {
              problem:
                "Um currículo precisa destacar a correspondência entre a experiência apresentada e os requisitos de cada vaga.",
              approach:
                "O app extrai palavras-chave da descrição da vaga, pontua a correspondência e reescreve o resumo e os bullets do currículo.",
              decisions: [
                {
                  title: "Usar a descrição da vaga como referência",
                  description: "A extração de palavras-chave e a pontuação do match partem do texto da oportunidade."
                },
                {
                  title: "Adaptar o conteúdo do currículo",
                  description:
                    "O resumo e os bullets são reescritos para cada vaga, com apoio de um assistente de chat."
                },
                {
                  title: "Oferecer importação e provedores de IA",
                  description: "O app importa PDF do LinkedIn e oferece Ollama, OpenAI, Anthropic e Gemini."
                }
              ],
              outcome:
                "O app gera currículos ajustados a cada vaga e reúne análise de correspondência, reescrita, chat e importação de PDF do LinkedIn."
            },
            stack: ["Rails 8", "SQLite", "Hotwire", "Stimulus", "LLM"],
            link: "https://github.com/fabisiakeduardo/curriculos",
            linkLabel: "github.com/fabisiakeduardo/curriculos",
            motif: "flux"
          },
          {
            name: "rust-pathtracer",
            slug: "rust-pathtracer",
            category: "RUST · GRÁFICOS",
            description:
              "Path tracer Monte Carlo em Rust com dois backends: CPU paralela com rayon e BVH, e GPU em tempo real sobre compute shaders OpenGL 4.3 com acumulação progressiva. Materiais lambertianos, metálicos e dielétricos, profundidade de campo e câmera livre interativa.",
            caseStudy: {
              problem:
                "Explorar path tracing Monte Carlo em Rust tanto para renderização paralela em CPU quanto para visualização interativa em GPU.",
              approach:
                "O projeto oferece um backend de CPU com rayon e BVH e um backend de GPU em compute shaders OpenGL 4.3 com acumulação progressiva.",
              decisions: [
                {
                  title: "Manter dois backends de renderização",
                  description:
                    "A CPU produz renderizações paralelas, enquanto a GPU oferece um path tracer interativo."
                },
                {
                  title: "Acelerar a renderização em CPU",
                  description: "O backend de CPU combina paralelismo com rayon e uma BVH."
                },
                {
                  title: "Acumular amostras progressivamente na GPU",
                  description:
                    "O backend OpenGL 4.3 usa compute shaders e acumulação progressiva, com câmera livre interativa."
                }
              ],
              outcome:
                "O projeto reúne renderização por CPU e GPU, materiais lambertianos, metálicos e dielétricos e profundidade de campo."
            },
            stack: ["Rust", "OpenGL", "GLSL", "Rayon", "BVH"],
            link: "https://github.com/fabisiakeduardo/rust-pathtracer",
            linkLabel: "github.com/fabisiakeduardo/rust-pathtracer",
            motif: "trace"
          },
          {
            name: "fio",
            slug: "fio",
            category: "LINUX · ÁUDIO",
            description:
              "Patchbay virtual de áudio para Linux com PipeWire e PulseAudio. Cria dispositivos virtuais, conecta aplicativos e microfones por regras salvas e restaura configurações quando o estado do servidor diverge.",
            caseStudy: {
              problem:
                "Configurar manualmente dispositivos e rotas de áudio com pactl exige repetir comandos para montar uma configuração que deveria continuar disponível.",
              approach:
                "fio cria dispositivos virtuais e salva rotas entre aplicativos, microfones e dispositivos por regras, reconciliando a configuração desejada com o servidor de áudio.",
              decisions: [
                {
                  title: "Usar a API de compatibilidade PulseAudio",
                  description:
                    "O backend usa libpulse-binding, funcionando com PipeWire por meio de pipewire-pulse sem código específico de PipeWire."
                },
                {
                  title: "Separar estado desejado e execução",
                  description:
                    "A configuração persistida e o planejamento puro de ações ficam separados da camada que executa operações no servidor."
                },
                {
                  title: "Detectar e corrigir divergências",
                  description:
                    "fio identifica dispositivos, rotas ou links que deixaram de corresponder à configuração salva e oferece restauração."
                }
              ],
              outcome:
                "Rotas salvas podem ser reaplicadas e regras para aplicativos também valem para streams que aparecem depois, sem repetir os comandos pactl manualmente."
            },
            stack: ["Rust", "SvelteKit", "TypeScript", "Tauri", "PipeWire"],
            link: "https://github.com/fabisiakeduardo/fio",
            linkLabel: "github.com/fabisiakeduardo/fio",
            motif: "audio"
          },
          {
            name: "AImongUS",
            slug: "aimongus",
            category: "ELIXIR · AGENTES",
            description:
              "Partidas de dedução social entre agentes LLM, acompanhadas ao vivo no navegador. Cada peão tem seu próprio GenServer, consulta uma visão limitada do jogo e age sobre um motor autoritativo; partidas podem ser gravadas e reproduzidas.",
            caseStudy: {
              problem:
                "Agentes de IA precisam jogar uma partida de dedução social com visões individuais, regras consistentes e uma experiência que permita acompanhar a partida.",
              approach:
                "Cada agente roda em seu próprio GenServer, consulta uma visão filtrada do motor de jogo autoritativo e envia intenções validadas pelas regras. A partida é acompanhada em uma interface Phoenix LiveView com Three.js.",
              decisions: [
                {
                  title: "Executar um processo por agente",
                  description: "Cada peão é um GenServer supervisionado pelo OTP e consulta o estado do jogo."
                },
                {
                  title: "Limitar o que cada agente pode observar",
                  description:
                    "A visão enviada ao prompt contém apenas o que aquele agente poderia observar na partida."
                },
                {
                  title: "Validar intenções no motor de jogo",
                  description:
                    "Movimentos, tarefas, eliminações, falas e votos passam por validação de regras no servidor."
                },
                {
                  title: "Gravar partidas e oferecer um adaptador local",
                  description:
                    "Partidas são gravadas como JSONL e o adaptador stub permite jogar localmente sem chaves de API."
                }
              ],
              outcome:
                "As partidas podem ser assistidas ao vivo no navegador e reproduzidas depois; o adaptador stub executa agentes roteirizados localmente sem custo de API."
            },
            stack: ["Elixir", "Phoenix LiveView", "OTP", "Three.js"],
            link: "https://github.com/fabisiakeduardo/aimongus",
            linkLabel: "github.com/fabisiakeduardo/aimongus",
            motif: "agents"
          },
          {
            name: "AnonDrop",
            slug: "anondrop",
            category: "COMPARTILHAMENTO · COLABORAÇÃO",
            description:
              "Compartilhamento anônimo de arquivos, sem conta, com edição colaborativa de texto e código no navegador, histórico de versões e diff.",
            caseStudy: {
              problem:
                "Compartilhar arquivos sem criar uma conta e colaborar em texto ou código no navegador são necessidades que pedem um fluxo simples de acesso.",
              approach:
                "O AnonDrop usa tokens para compartilhar arquivos anonimamente e combina edição colaborativa no navegador com Reverb e Monaco e histórico de versões.",
              decisions: [
                {
                  title: "Compartilhar por token",
                  description:
                    "O acesso anônimo é baseado em tokens, sem exigir uma conta para compartilhar arquivos."
                },
                {
                  title: "Editar texto e código no navegador",
                  description: "Reverb e Monaco dão suporte à edição colaborativa diretamente no navegador."
                },
                {
                  title: "Manter histórico de versões",
                  description: "O histórico permite consultar versões anteriores do conteúdo compartilhado."
                }
              ],
              outcome:
                "O projeto reúne compartilhamento anônimo, edição colaborativa no navegador e histórico de versões em uma ferramenta."
            },
            stack: ["Laravel", "Reverb", "Monaco", "SQLite"],
            link: "https://github.com/fabisiakeduardo/anondrop",
            linkLabel: "github.com/fabisiakeduardo/anondrop"
          },
          {
            name: "BananaGit",
            slug: "bananagit",
            category: "DESKTOP · GIT",
            description:
              "GUI de Git pra desktop que troca os comandos por ações em português claro: status, branches, stash e diff colorido, sem abrir terminal.",
            caseStudy: {
              problem:
                "Operações comuns de Git pela linha de comando podem ser pouco acessíveis para quem prefere uma interface gráfica.",
              approach:
                "O BananaGit é uma aplicação desktop em Kotlin e Compose Desktop que usa JGit e apresenta ações de Git em linguagem simples.",
              decisions: [
                {
                  title: "Construir uma interface desktop",
                  description: "Kotlin e Compose Desktop formam a interface gráfica do aplicativo."
                },
                {
                  title: "Usar JGit para operações de Git",
                  description: "JGit fornece a integração com repositórios Git dentro da aplicação."
                },
                {
                  title: "Apresentar ações em linguagem simples",
                  description:
                    "A interface organiza operações como status, branches, stash e diff sem depender de comandos digitados no terminal."
                }
              ],
              outcome: "O projeto oferece uma interface desktop para operações de Git com ações em linguagem simples."
            },
            stack: ["Kotlin", "Compose Desktop", "JGit"],
            link: "https://github.com/fabisiakeduardo/bananagit",
            linkLabel: "github.com/fabisiakeduardo/bananagit"
          },
          {
            name: "Singr",
            slug: "singr",
            category: "DISCORD · MÚSICA",
            description:
              "Bot de música self-hosted pro Discord, tocando áudio do YouTube e outras fontes nos canais de voz por slash commands.",
            caseStudy: {
              problem:
                "Um servidor Discord pode precisar de reprodução de música nos canais de voz com controle integrado à própria plataforma.",
              approach:
                "O Singr é um bot Java auto-hospedado que usa JDA para interagir com o Discord e LavaPlayer para reproduzir áudio.",
              decisions: [
                {
                  title: "Permitir hospedagem própria",
                  description: "O bot pode ser executado pelo responsável pelo servidor Discord."
                },
                {
                  title: "Usar comandos de barra",
                  description: "Comandos de barra oferecem a interface de controle dentro do Discord."
                },
                {
                  title: "Separar integração e reprodução",
                  description: "JDA integra o bot ao Discord, enquanto LavaPlayer cuida da reprodução de áudio."
                }
              ],
              outcome:
                "O Singr oferece reprodução de música nos canais de voz do Discord controlada por comandos de barra."
            },
            stack: ["Java", "JDA", "LavaPlayer"],
            link: "https://github.com/fabisiakeduardo/Singr",
            linkLabel: "github.com/fabisiakeduardo/Singr"
          },
          {
            name: "CDN",
            slug: "cdn",
            category: "API · MÍDIA",
            description:
              "Backend de CDN mínimo: recebe, armazena e serve imagens e vídeos por API JSON, com chave de API e limites configuráveis.",
            caseStudy: {
              problem:
                "Aplicações que trabalham com imagens e vídeos precisam de uma interface para enviar e servir esses arquivos com limites definidos.",
              approach:
                "O CDN é uma API JSON em Laravel para upload e disponibilização de imagens e vídeos, protegida por chave de API e com limites de arquivo configuráveis.",
              decisions: [
                {
                  title: "Oferecer uma API JSON",
                  description: "A API concentra as operações de envio e disponibilização de arquivos de mídia."
                },
                {
                  title: "Exigir chave de API",
                  description: "A autenticação por chave protege o acesso às operações da API."
                },
                {
                  title: "Configurar limites de arquivo",
                  description: "Os limites de arquivo podem ser ajustados para a instalação."
                }
              ],
              outcome:
                "O projeto fornece uma API Laravel para receber e servir imagens e vídeos com autenticação por chave e limites configuráveis."
            },
            stack: ["Laravel", "PHP"],
            link: "https://github.com/fabisiakeduardo/CDN",
            linkLabel: "github.com/fabisiakeduardo/CDN"
          },
          {
            name: "url-shortener",
            slug: "url-shortener",
            category: "UTILITÁRIO · LINKS",
            description: "Encurtador de URL direto ao ponto: cola uma URL, gera um link curto.",
            caseStudy: {
              problem: "Compartilhar endereços longos pode ser inconveniente quando um link curto é suficiente.",
              approach:
                "O url-shortener é uma pequena aplicação Laravel com SQLite que transforma uma URL em um link curto.",
              decisions: [
                {
                  title: "Manter o escopo enxuto",
                  description:
                    "A aplicação se concentra no fluxo de encurtar uma URL, sem apresentar recursos além desse objetivo."
                },
                {
                  title: "Usar Laravel para a aplicação",
                  description: "Laravel fornece a estrutura da aplicação web."
                },
                {
                  title: "Persistir dados em SQLite",
                  description: "SQLite é usado como banco de dados da aplicação."
                }
              ],
              outcome: "O resultado é uma aplicação pequena para gerar links curtos a partir de URLs."
            },
            stack: ["Laravel", "SQLite", "Tailwind CSS"],
            link: "https://github.com/fabisiakeduardo/url-shortener",
            linkLabel: "github.com/fabisiakeduardo/url-shortener"
          }
        ]
      }
    },
    experience: {
      heading: "Experiência",
      intro: {
        role: "Engenheiro de Software Independente (Self-employed, Contrato)",
        period: "Nov 2023 até o momento | Remoto",
        text:
          "Projetos diretos por contrato para clientes no Brasil e no exterior, cobrindo backend, frontend, Docker, CI/CD e operação em produção."
      },
      items: [
        {
          company: "Preço Local",
          period: "NOV 2025 → MAI 2026",
          bullets: [
            "Desenvolvi o produto inteiro sozinho para o cliente: API em Node.js, TypeScript e PostgreSQL, app em React Native (Expo) e painel web das lojas em React e Vite.",
            "Implementei busca geográfica com Redis e ranking combinando distância, preço, popularidade e preferências do usuário.",
            "Construí o cadastro de produtos, preços, estoque e promoções para lojas e a busca por cidade ou região, comparação de ofertas e favoritos para consumidores.",
            "Cuidei de infraestrutura, Docker, CI/CD e publicação na App Store e no Google Play nas contas do cliente, encerrando minha participação após a entrega."
          ],
          tags:
            ["Node.js", "TypeScript", "PostgreSQL", "Redis", "React Native", "Expo", "React", "Vite", "Docker", "CI/CD"],
          links: [
            { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.anonymous.consultapreco" },
            { label: "App Store", url: "https://apps.apple.com/br/app/pre%C3%A7o-local/id6757374197" }
          ]
        },
        {
          company: "Sky Store",
          period: "JUN 2025 → NOV 2025",
          bullets: [
            "Construí sozinho um e-commerce de produtos digitais (chaves de jogos, assinaturas de streaming e links de download) com Node.js, Express, React, Next.js, PostgreSQL, Prisma e AWS.",
            "Implementei a entrega assíncrona com RabbitMQ, alocando automaticamente uma chave do estoque ou liberando o link após a confirmação do pagamento.",
            "Adicionei controle de estoque que marca o produto como esgotado assim que as chaves acabam, além de e-mails transacionais e mídia no Amazon S3.",
            "Criei o painel administrativo de produtos, preços, página inicial e pedidos e mantive os deploys até sair antes da etapa final."
          ],
          tags:
            ["Node.js", "Express", "React", "Next.js", "PostgreSQL", "Prisma", "RabbitMQ", "AWS S3", "Docker", "CI/CD"],
          links: []
        },
        {
          company: "AmericanoPolis Roleplay",
          period: "ABR 2025 → AGO 2025",
          bullets: [
            "Arquitetei do zero um servidor customizado de roleplay no FiveM para GTA V como único programador, para o mesmo cliente de Sky Store e Rituais de Axé.",
            "Desenvolvi integrações no servidor em Lua e um portal web integrado para os jogadores gerenciarem vários personagens e veículos.",
            "Implementei compras de VIP e gemas com ativação automática no jogo e atuei com um artista 3D que trouxe para mapas e recursos visuais, entregando o servidor completo."
          ],
          tags: ["FiveM", "Lua", "Portal Web"],
          links: []
        },
        {
          company: "Rituais de Axé",
          period: "SET 2024 → JUN 2025",
          bullets: [
            "Desenvolvi e operei sozinho uma plataforma de cursos online e conteúdo educacional com Next.js, React, Node.js, Express, PostgreSQL, Prisma, Redis e AWS.",
            "Implementei pagamentos por Pix, cartão e boleto com liberação automática do curso após confirmação, planos de 30 dias, renovações e e-mails transacionais.",
            "Adicionei login por código enviado por e-mail, armazenamento de vídeos e e-books no Amazon S3 e cache com Redis para dados de clientes.",
            "Construí o painel administrativo com controle de acesso por papéis (RBAC) e cuidei de infraestrutura, deploy e operação em produção até a saída do projeto."
          ],
          tags: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "AWS S3", "RBAC", "Pix"],
          links: []
        },
        {
          company: "Plataforma de Ensino K-12 (Cliente Internacional, Confidencial)",
          period: "2024 · 2 MESES",
          bullets: [
            "Atuei no desenvolvimento de uma plataforma de ensino K-12 para um cliente internacional confidencial com React, Vite e Express.",
            "Participei da versão inicial em Cloud Firestore e da reconstrução da plataforma com PostgreSQL para dar mais solidez à camada de dados.",
            "Desenvolvi fluxos com IA para criar atividades e avaliações, gerar vídeos e áudios e montar quizzes adaptados às lacunas de aprendizado de cada estudante.",
            "Implementei recursos de gamificação e controle parental para acompanhamento do progresso dos alunos."
          ],
          tags: ["React", "Express", "Vite", "Cloud Firestore", "PostgreSQL", "IA"],
          links: []
        },
        {
          company: "Plataforma de Consulta de Dados (Cliente confidencial)",
          period: "NOV 2023 → SET 2024",
          bullets: [
            "Fiz a maior parte do desenvolvimento ao lado de outro desenvolvedor, corrigindo e estendendo o sistema existente em PHP 8 puro e MySQL com APIs de busca antes de construir a substituição completa em Node.js, Express, React, Next.js, PostgreSQL e Redis.",
            "Criei um sistema modular de plugins registrados em runtime com dependências entre módulos, normalizando respostas de APIs externas contratadas, scrapers próprios com Puppeteer e bancos de dados em um pipeline único com retries e tratamento de falhas.",
            "Implementei o débito transacional de créditos no PostgreSQL para cobrar somente após sucesso na consulta, junto com autenticação JWT e painel administrativo com permissões.",
            "Adicionei limites de consulta por módulo e por conta, CAPTCHA, detecção de bots e correções de vulnerabilidades em produção.",
            "Cuidei da infraestrutura e da operação enquanto a plataforma chegava a mais de 5.000 clientes, otimizando cenários específicos de busca lenta de cerca de 10s para 5s e de cerca de 30s para 10s."
          ],
          tags:
            ["Node.js", "Express", "React", "Next.js", "PostgreSQL", "Redis", "Puppeteer", "PHP 8", "MySQL", "JWT"],
          links: []
        }
      ]
    },
    stack: {
      heading: "Stack",
      short: ["linguagens", "frameworks", "dados", "infra", "apis & auth"],
      intro: "Com o que eu trabalho. Pra lista completa, digita `neofetch` no terminal lá em cima.",
      groups: [
        {
          name: "Linguagens",
          items: ["TypeScript", "JavaScript", "PHP", "Java", "Ruby", "Kotlin", "Rust", "Elixir", "Lua"]
        },
        {
          name: "Frameworks & libs",
          items: [
            "Node.js",
            "Express.js",
            "Bun",
            "Elysia",
            "React",
            "Next.js",
            "React Native",
            "Expo",
            "Vite",
            "Vue.js",
            "TanStack Start",
            "Tailwind CSS",
            "Rails",
            "Laravel"
          ]
        },
        {
          name: "Dados & mensageria",
          items: [
            "PostgreSQL",
            "Redis",
            "RabbitMQ",
            "BullMQ",
            "Cloud Firestore",
            "Prisma",
            "Drizzle ORM",
            "MySQL",
            "MongoDB",
            "SQLite"
          ]
        },
        {
          name: "Infra & DevOps",
          items: [
            "AWS (S3)",
            "Docker",
            "Linux (Arch)",
            "Git",
            "CI/CD",
            "GitHub Actions",
            "Firebase",
            "Proxmox",
            "Nginx",
            "MinIO"
          ]
        },
        {
          name: "APIs, auth, pagamentos e práticas",
          items: [
            "REST APIs",
            "gRPC",
            "Microsserviços",
            "OIDC",
            "JWT",
            "2FA",
            "RBAC",
            "Stripe",
            "Pix",
            "Testes unitários e de integração",
            "Scrum"
          ]
        }
      ]
    },
    about: {
      heading: "Sobre",
      body:
        "Nos últimos 3 anos, trabalhei de forma independente por contrato para clientes no Brasil e no exterior, quase sempre como o único ou o principal desenvolvedor de cada produto. Meu trabalho cobre desde a modelagem de banco e APIs REST até interfaces web ou mobile, Docker, CI/CD e operação em produção. Nesse período, ajudei a reconstruir uma plataforma de consulta de dados que passou de 5.000 clientes, publiquei um app de comparação de preços na App Store e no Google Play e atuei em uma plataforma de ensino K-12 com IA para um cliente internacional. Minha base está em Node.js, TypeScript e PostgreSQL, com facilidade para trabalhar em outras stacks e inteiramente em inglês.",
      facts: [
        { label: "Base", value: "Rio Grande do Sul, Brasil" },
        { label: "Formação", value: "Ciência da Computação, Universidade Regional Integrada (2024 - 2027)" },
        { label: "Idiomas", value: "Português nativo, inglês profissional" },
        { label: "Foco", value: "APIs Backend, Pagamentos e Créditos, Filas Assíncronas, Busca e Modelagem de Dados" }
      ]
    },
    security: {
      heading: "Aprendendo a defender o que eu construo",
      shippedLabel: "já no meu trabalho",
      learningLabel: "estudando agora",
      shipped: [
        {
          key: "identity",
          text:
            "Implementei um Identity Provider OIDC completo com Authorization Code Flow, JWT, JWKS, introspecção de token, 2FA e gestão de sessões.",
          href: "/projects/vianova"
        },
        {
          key: "credits",
          text:
            "Implementei o débito transacional de créditos no PostgreSQL para cobrar somente após sucesso na consulta, junto com autenticação JWT e painel administrativo com permissões.",
          href: "/#experience"
        },
        {
          key: "payments",
          text:
            "Implementei pagamentos por Pix, cartão e boleto com liberação automática do curso após confirmação, planos de 30 dias, renovações e e-mails transacionais.",
          href: "/#experience"
        },
        {
          key: "hardening",
          text:
            "Adicionei limites de consulta por módulo e por conta, CAPTCHA, detecção de bots e correções de vulnerabilidades em produção.",
          href: "/#experience"
        }
      ],
      learning: ["Segurança ofensiva e pentesting"]
    },
    blog: {
      heading: "Blog",
      intro: "O que eu construo, aprendo e quebro no caminho.",
      readMore: "Ler post",
      ptOnly: "post em pt-BR",
      backToBlog: "Voltar pro blog"
    },
    footer: {
      heading: "Vamos construir algo?",
      copy: "Copiar e-mail",
      copied: "Copiado",
      note:
        "Aberto apenas a oportunidades 100% remotas, no Brasil ou no exterior, como engenheiro de software backend ou full stack, com trabalho em inglês.",
      email: "eduardofabisiak@proton.me",
      socials: [
        { label: "GitHub", url: "https://github.com/fabisiakeduardo" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/eduardofabisiak" }
      ],
      location: "Rio Grande do Sul · Brasil",
      copyright: "$ echo \"© 2026 Eduardo Fabisiak\""
    },
    notFound: {
      error: "arquivo ou diretório inexistente",
      hint: "Essa página não existe, ou ainda não foi escrita.",
      back: "$ cd ~"
    }
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      security: "Security",
      experience: "Experience",
      stack: "Stack",
      blog: "Blog",
      contact: "Contact",
      skip: "skip to content",
      label: "main navigation",
      menu: "open menu",
      close: "close menu"
    },
    hero: {
      name: "Eduardo Fabisiak",
      role:
        "Backend-focused software engineer shipping REST APIs, payment flows, async queues and production infrastructure with Node.js, TypeScript and PostgreSQL.",
      ctaPrimary: "See the work",
      dragHint: "drag to spin",
      facts: [
        { label: "role", value: "Backend Software Engineer" },
        { label: "location", value: "Rio Grande do Sul, Brazil" },
        { label: "timezone", value: "America/Sao_Paulo" },
        { label: "experience", value: "3 years" },
        { label: "languages", value: "Portuguese (native), English (professional)" }
      ]
    },
    meta: {
      title: "Eduardo Enrique Fabisiak",
      description:
        "Eduardo Enrique Fabisiak, backend-focused Software Engineer. Node.js, TypeScript, PostgreSQL, Redis, AWS and Docker. Remote work from Brazil."
    },
    terminal: {
      host: "guest@fabisiak.dev",
      path: "~",
      welcome: "fabisiak.dev remote shell. type `help`.",
      placeholder: "type a command",
      quick: ["help", "whoami", "ls", "cat naia", "shield", "impact"],
      notFound: "command not found: {cmd}. try `help`.",
      helpTitle: "available commands",
      help: [
        ["whoami", "who this is"],
        ["ls", "list projects"],
        ["cat <name>", "inspect project summary and stack"],
        ["open <name>", "open a case study"],
        ["cd <section>", "jump to a page section"],
        ["shield", "shield status"],
        ["impact", "fire matter into the accretion disk"],
        ["spin", "accelerate disk rotation"],
        ["neofetch", "print the stack"],
        ["contact", "email and links"],
        ["lang pt|en", "switch language"],
        ["history", "session command history"],
        ["clear", "wipe the screen"]
      ],
      whoami:
        ["eduardo fabisiak", "backend-focused software engineer", "rio grande do sul, brazil. 3 years of experience."],
      lsDir: "projects/",
      lsHint: "click a project or type `cat <name>` / `open <name>`",
      openMissing: "which project? `open naia`, for example",
      openUnknown: "no such project",
      catMissing: "which project? `cat mitsy`, for example",
      cdUsage: "sections: about, projects, security, experience, stack, blog, contact",
      cdOk: "jumping to #{section}",
      cdUnknown: "section not found: {section}",
      spinOk: "orbital spin boost applied.",
      historyEmpty: "no commands run yet.",
      shield: "shield: nominal",
      shieldCount: "{count} impacts absorbed this session",
      shieldStudying: "studying: offensive security & pentesting",
      impact: ["object on approach", "deflected. shield holds."],
      contactTitle: "contact",
      langOk: "language switched to english",
      langUsage: "usage: lang pt | lang en",
      sudoDenied: "you are not in the sudoers file. this incident will be reported.",
      sudoGranted: ["permission granted", "opening your mail app"],
      sudoNiceTry: "nice try.",
      neofetchRole: "role",
      neofetchBase: "base",
      role: "backend engineer",
      base: "rio grande do sul, brazil"
    },
    projects: {
      heading: "Projects",
      intro: "Own products built end to end, from data modeling to deploy.",
      caseStudyCta: "Read case study",
      projectsPath: "~/projects",
      backToProjects: "Back to projects",
      contentsLabel: "case study contents",
      stackLabel: "stack",
      caseStudyLabels: { problem: "Problem", approach: "Approach", decisions: "Decisions", outcome: "Outcome" },
      items: [
        {
          name: "Mitsy",
          slug: "mitsy",
          category: "DISCORD · COMMUNITY",
          description:
            "Discord community bot and Vue.js web dashboard that grew past 1,000 servers and earned official Discord verification. Built between 2020 and 2023, evolving from Java to Node.js with gRPC services and finally TypeScript with a custom slash-command library and PostgreSQL.",
          caseStudy: {
            problem:
              "Discord communities needed a single bot covering moderation, per-server configuration, profiles, badges, fun features and virtual economy without juggling separate tools, paired with a web dashboard for easier setup.",
            approach:
              "I built and iterated on the bot and its Vue.js dashboard over three years while collaborating with a community of over 100 people, more than 10 moderators, artists and another developer. As the product grew, I evolved both the stack and the architecture, separating services with gRPC during the Node.js phase before moving to TypeScript and PostgreSQL.",
            decisions: [
              {
                description:
                  "Rewrote the bot across three iterations, moving from Java to JavaScript with Discord.js and finally to TypeScript with Eris for tighter control and type safety."
              },
              { description: "Built a custom slash-command library directly on top of Eris." },
              {
                description:
                  "Migrated storage from MongoDB to PostgreSQL to organize server settings, profiles, badges and virtual economy data."
              },
              {
                description:
                  "During Mitsy's Node.js phase (2020 to 2023), split the project into four services (global API, Discord bot backend, image generator and a helper bot for Mitsy's support server), using gRPC for structured communication between the global API, the Discord bot and the image generator."
              }
            ],
            outcome:
              "Mitsy reached more than 1,000 Discord servers and earned official Discord verification. It started with 5 supporters on Catarse and later added a premium plan, before I shut it down in 2023 because funding no longer covered operating costs."
          },
          stack: ["TypeScript", "Node.js", "gRPC", "Eris", "Vue.js", "PostgreSQL", "Java", "Discord.js", "MongoDB"],
          links: [
            { label: "top.gg/bot/762476895202967563", url: "https://top.gg/bot/762476895202967563" },
            { label: "catarse.me/mitsy", url: "https://www.catarse.me/mitsy" }
          ],
          motif: "field"
        },
        {
          name: "Naia",
          slug: "naia",
          description:
            "Open-source multi-tenant platform for WhatsApp and Telegram campaigns, scheduling, contact segmentation, automations and usage credits. Built in 2026 as a TypeScript monorepo with Bun, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ and Redis.",
          caseStudy: {
            problem:
              "After building an early bulk messaging tool in 2023 that served a few clients, I wanted to rebuild it cleanly to handle multi-tenant campaigns across WhatsApp and Telegram with reliable queueing, clear session isolation and accurate credit accounting.",
            approach:
              "I structured the 2026 rewrite as a TypeScript monorepo using Bun, Turborepo, Elysia, React, TanStack Start, PostgreSQL, Drizzle ORM, BullMQ, Redis, MinIO/S3, Baileys, GramJS and Docker, connecting it to ViaNova for identity and access.",
            decisions: [
              {
                description:
                  "Split the API, background worker and messaging session host into separate services so long-lived WhatsApp and Telegram connections stay isolated from HTTP traffic and job execution."
              },
              {
                description:
                  "Implemented at-least-once delivery with idempotency, task recovery and credit debits inside the same database transaction to avoid double charges or lost state."
              },
              {
                description:
                  "Added integration tests alongside the monorepo setup to verify campaign flows, queues and database transactions."
              }
            ],
            outcome:
              "The 2026 version ran in production, did not gain users, and I decided to shut it down and publish the full source code on GitHub at github.com/fabisiakeduardo/Naia."
          },
          stack: [
            "Bun",
            "Elysia",
            "TypeScript",
            "React",
            "TanStack Start",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "Redis",
            "Docker"
          ],
          link: "https://github.com/fabisiakeduardo/Naia",
          linkLabel: "github.com/fabisiakeduardo/Naia",
          motif: "broadcast",
          category: "SaaS · MESSAGING"
        },
        {
          name: "ViaNova",
          slug: "vianova",
          description:
            "Open-source OIDC Identity Provider and multi-tenant access platform built to serve as the shared auth and billing layer behind Naia and planned SaaS products. Written in TypeScript with Bun, Elysia, TanStack Start, React, PostgreSQL, Drizzle ORM, BullMQ, MinIO, Stripe and Docker.",
          caseStudy: {
            problem:
              "Building separate login, organization permissions and billing logic inside each planned SaaS product creates duplicated auth code and inconsistent access rules across tenants.",
            approach:
              "I designed ViaNova in 2026 as a standalone identity and access core in a TypeScript monorepo with Bun, Elysia, TanStack Start, React, PostgreSQL, Drizzle ORM, BullMQ, MinIO, Stripe and Docker, powering authentication and permissions for Naia.",
            decisions: [
              {
                description:
                  "Implemented a full OIDC Identity Provider with Authorization Code Flow, JWT, JWKS, token introspection, 2FA and session management."
              },
              {
                description:
                  "Modeled users, organizations and permissions across products, applications and tenants, alongside scoped service tokens for backend-to-backend calls."
              },
              {
                description:
                  "Centralized internal auth, transactional emails and Stripe billing in one hub so connected applications consume entitlements instead of reimplementing subscriptions."
              }
            ],
            outcome:
              "ViaNova served as Naia's identity and access layer. After shutting down the 2026 product attempt without external customers, I published the repository as open source at github.com/fabisiakeduardo/ViaNova."
          },
          stack: [
            "Bun",
            "Elysia",
            "TypeScript",
            "TanStack Start",
            "React",
            "PostgreSQL",
            "Drizzle ORM",
            "BullMQ",
            "OIDC",
            "Stripe",
            "Docker"
          ],
          link: "https://github.com/fabisiakeduardo/ViaNova",
          linkLabel: "github.com/fabisiakeduardo/ViaNova",
          motif: "orbit",
          category: "IDENTITY · BILLING"
        }
      ],
      oss: {
        heading: "Open source",
        intro: "Tools I built for myself and published for anyone to use.",
        items: [
          {
            name: "Currículos",
            slug: "curriculos",
            category: "AI · PRODUCTIVITY",
            description:
              "Rails app that generates resumes tailored to each job posting: extracts keywords from the description, scores the match and rewrites summary and bullets. Chat assistant, LinkedIn PDF import and multi-provider AI (Ollama, OpenAI, Anthropic, Gemini).",
            caseStudy: {
              problem:
                "A resume needs to highlight the match between the experience it presents and the requirements of each job posting.",
              approach:
                "The app extracts keywords from a job description, scores the match and rewrites the resume summary and bullets.",
              decisions: [
                {
                  title: "Use the job posting as a reference",
                  description: "Keyword extraction and match scoring start from the opportunity's text."
                },
                {
                  title: "Tailor the resume content",
                  description: "The summary and bullets are rewritten for each job, with help from a chat assistant."
                },
                {
                  title: "Offer PDF import and AI providers",
                  description: "The app imports LinkedIn PDFs and offers Ollama, OpenAI, Anthropic and Gemini."
                }
              ],
              outcome:
                "The app generates resumes tailored to each job and combines match analysis, rewriting, chat and LinkedIn PDF import."
            },
            stack: ["Rails 8", "SQLite", "Hotwire", "Stimulus", "LLM"],
            link: "https://github.com/fabisiakeduardo/curriculos",
            linkLabel: "github.com/fabisiakeduardo/curriculos",
            motif: "flux"
          },
          {
            name: "rust-pathtracer",
            slug: "rust-pathtracer",
            category: "RUST · GRAPHICS",
            description:
              "Monte Carlo path tracer in Rust with two backends: a parallel CPU renderer (rayon + BVH) and a real-time GPU path tracer on OpenGL 4.3 compute shaders with progressive accumulation. Lambertian, metal and dielectric materials, depth of field and an interactive fly camera.",
            caseStudy: {
              problem:
                "Explore Monte Carlo path tracing in Rust through both parallel CPU rendering and interactive GPU visualization.",
              approach:
                "The project offers a CPU backend using rayon and BVH and a GPU backend using OpenGL 4.3 compute shaders with progressive accumulation.",
              decisions: [
                {
                  title: "Keep two rendering backends",
                  description: "The CPU produces parallel renders while the GPU offers an interactive path tracer."
                },
                {
                  title: "Accelerate CPU rendering",
                  description: "The CPU backend combines parallelism with rayon and a BVH."
                },
                {
                  title: "Accumulate GPU samples progressively",
                  description:
                    "The OpenGL 4.3 backend uses compute shaders and progressive accumulation with an interactive fly camera."
                }
              ],
              outcome:
                "The project combines CPU and GPU rendering, Lambertian, metal and dielectric materials, and depth of field."
            },
            stack: ["Rust", "OpenGL", "GLSL", "Rayon", "BVH"],
            link: "https://github.com/fabisiakeduardo/rust-pathtracer",
            linkLabel: "github.com/fabisiakeduardo/rust-pathtracer",
            motif: "trace"
          },
          {
            name: "fio",
            slug: "fio",
            category: "LINUX · AUDIO",
            description:
              "Virtual audio patchbay for Linux with PipeWire and PulseAudio. Creates virtual devices, routes applications and microphones through saved rules, and restores configuration when the server state drifts.",
            caseStudy: {
              problem:
                "Manually configuring audio devices and routes with pactl means repeating commands for a setup that should remain available.",
              approach:
                "fio creates virtual devices and saves rules for routing applications, microphones and devices, reconciling the desired configuration with the audio server.",
              decisions: [
                {
                  title: "Use the PulseAudio compatibility API",
                  description:
                    "The backend uses libpulse-binding and works with PipeWire through pipewire-pulse without PipeWire-specific code."
                },
                {
                  title: "Separate desired state from execution",
                  description:
                    "Persisted configuration and pure action planning are separate from the layer that performs server operations."
                },
                {
                  title: "Detect and correct drift",
                  description:
                    "fio identifies devices, routes or links that no longer match saved configuration and offers restoration."
                }
              ],
              outcome:
                "Saved routes can be reapplied and application rules also cover streams that appear later, without repeating pactl commands manually."
            },
            stack: ["Rust", "SvelteKit", "TypeScript", "Tauri", "PipeWire"],
            link: "https://github.com/fabisiakeduardo/fio",
            linkLabel: "github.com/fabisiakeduardo/fio",
            motif: "audio"
          },
          {
            name: "AImongUS",
            slug: "aimongus",
            category: "ELIXIR · AGENTS",
            description:
              "Social deduction matches between LLM agents, watched live in the browser. Each pawn has its own GenServer, polls a limited view of the game and acts through an authoritative engine; matches can be recorded and replayed.",
            caseStudy: {
              problem:
                "AI agents need to play a social deduction match with individual views, consistent rules and an experience that lets people follow the game.",
              approach:
                "Each agent runs in its own GenServer, polls a filtered view of the authoritative game engine and submits intents validated against its rules. Matches are watched through a Phoenix LiveView interface with Three.js.",
              decisions: [
                {
                  title: "Run one process per agent",
                  description: "Each pawn is an OTP-supervised GenServer that polls the game state."
                },
                {
                  title: "Limit what each agent can observe",
                  description: "The view sent to a prompt contains only what that agent could observe in the match."
                },
                {
                  title: "Validate intents in the game engine",
                  description: "Moves, tasks, kills, speech and votes are validated against server-side rules."
                },
                {
                  title: "Record matches and provide a local adapter",
                  description: "Matches are recorded as JSONL, and the stub adapter runs locally without API keys."
                }
              ],
              outcome:
                "Matches can be watched live in the browser and replayed later; the stub adapter runs scripted agents locally with no API cost."
            },
            stack: ["Elixir", "Phoenix LiveView", "OTP", "Three.js"],
            link: "https://github.com/fabisiakeduardo/aimongus",
            linkLabel: "github.com/fabisiakeduardo/aimongus",
            motif: "agents"
          },
          {
            name: "AnonDrop",
            slug: "anondrop",
            category: "SHARING · COLLABORATION",
            description:
              "Anonymous file sharing with no account, plus real-time collaborative text and code editing in the browser, version history and diffs.",
            caseStudy: {
              problem:
                "Sharing files without creating an account and collaborating on text or code in the browser call for a simple access flow.",
              approach:
                "AnonDrop uses tokens for anonymous file sharing and combines collaborative browser editing with Reverb and Monaco and version history.",
              decisions: [
                {
                  title: "Share through tokens",
                  description: "Anonymous access is token-based, with no account required to share files."
                },
                {
                  title: "Edit text and code in the browser",
                  description: "Reverb and Monaco support collaborative editing directly in the browser."
                },
                {
                  title: "Keep version history",
                  description: "The history makes earlier versions of shared content available for review."
                }
              ],
              outcome:
                "The project brings anonymous sharing, collaborative browser editing and version history together in one tool."
            },
            stack: ["Laravel", "Reverb", "Monaco", "SQLite"],
            link: "https://github.com/fabisiakeduardo/anondrop",
            linkLabel: "github.com/fabisiakeduardo/anondrop"
          },
          {
            name: "BananaGit",
            slug: "bananagit",
            category: "DESKTOP · GIT",
            description:
              "A desktop Git GUI that swaps commands for plain-language actions: status, branches, stash and colored diff, no terminal needed.",
            caseStudy: {
              problem:
                "Common Git operations through the command line can be less accessible to people who prefer a graphical interface.",
              approach:
                "BananaGit is a Kotlin and Compose Desktop application that uses JGit and presents Git actions in plain language.",
              decisions: [
                {
                  title: "Build a desktop interface",
                  description: "Kotlin and Compose Desktop provide the application's graphical interface."
                },
                {
                  title: "Use JGit for Git operations",
                  description: "JGit provides integration with Git repositories inside the application."
                },
                {
                  title: "Present actions in plain language",
                  description:
                    "The interface organizes operations such as status, branches, stash and diff without requiring commands to be typed into a terminal."
                }
              ],
              outcome: "The project provides a desktop interface for Git operations with plain-language actions."
            },
            stack: ["Kotlin", "Compose Desktop", "JGit"],
            link: "https://github.com/fabisiakeduardo/bananagit",
            linkLabel: "github.com/fabisiakeduardo/bananagit"
          },
          {
            name: "Singr",
            slug: "singr",
            category: "DISCORD · MUSIC",
            description:
              "Self-hosted Discord music bot, streaming audio from YouTube and other sources into voice channels via slash commands.",
            caseStudy: {
              problem:
                "A Discord server may need music playback in voice channels with controls integrated into the platform.",
              approach:
                "Singr is a self-hosted Java bot that uses JDA to interact with Discord and LavaPlayer to play audio.",
              decisions: [
                {
                  title: "Allow self-hosting",
                  description: "The person responsible for a Discord server can run the bot themselves."
                },
                {
                  title: "Use slash commands",
                  description: "Slash commands provide the control interface inside Discord."
                },
                {
                  title: "Separate integration and playback",
                  description: "JDA integrates the bot with Discord, while LavaPlayer handles audio playback."
                }
              ],
              outcome: "Singr provides music playback in Discord voice channels controlled through slash commands."
            },
            stack: ["Java", "JDA", "LavaPlayer"],
            link: "https://github.com/fabisiakeduardo/Singr",
            linkLabel: "github.com/fabisiakeduardo/Singr"
          },
          {
            name: "CDN",
            slug: "cdn",
            category: "API · MEDIA",
            description:
              "Minimal CDN backend: receives, stores and serves images and videos over a JSON API, with API key auth and configurable limits.",
            caseStudy: {
              problem:
                "Applications working with images and videos need an interface to upload and serve those files with defined limits.",
              approach:
                "CDN is a Laravel JSON API for uploading and serving images and videos, protected by an API key and configurable file limits.",
              decisions: [
                {
                  title: "Provide a JSON API",
                  description: "The API brings media upload and serving operations together."
                },
                {
                  title: "Require an API key",
                  description: "Key-based authentication protects access to the API operations."
                },
                { title: "Configure file limits", description: "File limits can be adjusted for an installation." }
              ],
              outcome:
                "The project provides a Laravel API for receiving and serving images and videos with key-based authentication and configurable limits."
            },
            stack: ["Laravel", "PHP"],
            link: "https://github.com/fabisiakeduardo/CDN",
            linkLabel: "github.com/fabisiakeduardo/CDN"
          },
          {
            name: "url-shortener",
            slug: "url-shortener",
            category: "UTILITY · LINKS",
            description: "Straight-to-the-point URL shortener: paste a URL, get a short link.",
            caseStudy: {
              problem: "Sharing long addresses can be inconvenient when a short link is enough.",
              approach: "url-shortener is a small Laravel application with SQLite that turns a URL into a short link.",
              decisions: [
                {
                  title: "Keep the scope small",
                  description:
                    "The application focuses on shortening a URL without presenting features beyond that purpose."
                },
                {
                  title: "Use Laravel for the application",
                  description: "Laravel provides the web application framework."
                },
                { title: "Persist data in SQLite", description: "SQLite is used as the application's database." }
              ],
              outcome: "The result is a small application for generating short links from URLs."
            },
            stack: ["Laravel", "SQLite", "Tailwind CSS"],
            link: "https://github.com/fabisiakeduardo/url-shortener",
            linkLabel: "github.com/fabisiakeduardo/url-shortener"
          }
        ]
      }
    },
    experience: {
      heading: "Experience",
      intro: {
        role: "Independent Software Engineer (Self-employed, Contract)",
        period: "Nov 2023 - Present | Remote",
        text:
          "Direct contract projects for clients in Brazil and abroad, owning backend, frontend, Docker, CI/CD and production operations."
      },
      items: [
        {
          company: "Preço Local",
          period: "NOV 2025 → MAY 2026",
          bullets: [
            "Built the entire product solo for a client: Node.js, TypeScript and PostgreSQL API, React Native (Expo) mobile app and React with Vite merchant panel.",
            "Implemented geographic search with Redis and a ranking model combining distance, price, popularity and user preferences.",
            "Built store tools for products, prices, stock and promotions alongside consumer search by city or region, offer comparison and favorites.",
            "Managed infrastructure, Docker, CI/CD and publishing on the App Store and Google Play under the client's accounts; concluded participation after delivery."
          ],
          tags:
            ["Node.js", "TypeScript", "PostgreSQL", "Redis", "React Native", "Expo", "React", "Vite", "Docker", "CI/CD"],
          links: [
            { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.anonymous.consultapreco" },
            { label: "App Store", url: "https://apps.apple.com/br/app/pre%C3%A7o-local/id6757374197" }
          ]
        },
        {
          company: "Sky Store",
          period: "JUN 2025 → NOV 2025",
          bullets: [
            "Built a digital-goods e-commerce platform solo for game keys, streaming subscriptions and download links using Node.js, Express, React, Next.js, PostgreSQL, Prisma and AWS.",
            "Implemented asynchronous order fulfillment with RabbitMQ, releasing a stocked key or download link automatically after payment confirmation.",
            "Added inventory tracking that switches products to sold out automatically once keys run out, plus transactional emails and Amazon S3 media storage.",
            "Built an admin panel for products, pricing, homepage layout and orders, and ran deployments until leaving before the final phase."
          ],
          tags:
            ["Node.js", "Express", "React", "Next.js", "PostgreSQL", "Prisma", "RabbitMQ", "AWS S3", "Docker", "CI/CD"],
          links: []
        },
        {
          company: "AmericanoPolis Roleplay",
          period: "APR 2025 → AUG 2025",
          bullets: [
            "Architected a custom FiveM multiplayer server for GTA V from scratch as the sole programmer, for the same client behind Sky Store and Rituais de Axé.",
            "Built server-side integrations in Lua alongside a connected web player portal for managing multiple characters and vehicles.",
            "Implemented VIP and gem purchases with automatic in-game activation and collaborated with a 3D artist I brought in for maps and visual assets, delivering the complete server."
          ],
          tags: ["FiveM", "Lua", "Web Portal"],
          links: []
        },
        {
          company: "Rituais de Axé",
          period: "SEP 2024 → JUN 2025",
          bullets: [
            "Built and operated an online course and educational content platform solo with Next.js, React, Node.js, Express, PostgreSQL, Prisma, Redis and AWS.",
            "Implemented payments via Pix, card and boleto with automatic course unlock after confirmation, 30-day access plans, renewals and transactional emails.",
            "Added passwordless sign-in via email code, Amazon S3 storage for course videos and e-books, and Redis caching for customer data.",
            "Built an admin panel with role-based access control (RBAC) and managed infrastructure, deployments and production operations before handoff."
          ],
          tags: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "AWS S3", "RBAC", "Pix"],
          links: []
        },
        {
          company: "K-12 Learning Platform (International Client, Confidential)",
          period: "2024 · 2 MONTHS",
          bullets: [
            "Worked on a K-12 learning platform for a confidential international client using React, Vite and Express.",
            "Built on Cloud Firestore initially and later participated in rebuilding the platform with PostgreSQL for a more solid data layer.",
            "Developed AI-assisted flows to write study activities and assessments, generate video and audio content, and build adaptive quizzes targeting each student's learning gaps.",
            "Implemented gamification mechanics and parental controls allowing guardians to follow student progress."
          ],
          tags: ["React", "Express", "Vite", "Cloud Firestore", "PostgreSQL", "AI"],
          links: []
        },
        {
          company: "Data Search Platform (Confidential Client)",
          period: "NOV 2023 → SEP 2024",
          bullets: [
            "Handled most of the development alongside one other developer, first fixing and extending an existing plain PHP 8 and MySQL system with search APIs before replacing it in Node.js, Express, React, Next.js, PostgreSQL and Redis.",
            "Designed a runtime plugin architecture for query modules with inter-module dependencies, normalizing responses from paid external APIs, custom Puppeteer scrapers and databases into a single pipeline with retries and failure handling.",
            "Implemented transactional credit debits in PostgreSQL so accounts are charged only after a successful query, paired with JWT authentication and an admin panel with permissions.",
            "Added per-module and per-account query limits, CAPTCHA, bot detection and security vulnerability fixes in production.",
            "Managed infrastructure and deployments as the platform reached over 5,000 customers, optimizing specific slow query cases from roughly 10s to 5s and from roughly 30s to 10s."
          ],
          tags:
            ["Node.js", "Express", "React", "Next.js", "PostgreSQL", "Redis", "Puppeteer", "PHP 8", "MySQL", "JWT"],
          links: []
        }
      ]
    },
    stack: {
      heading: "Stack",
      short: ["languages", "frameworks", "data", "infra", "apis & auth"],
      intro: "What I work with. For the full list, type `neofetch` in the terminal above.",
      groups: [
        {
          name: "Languages",
          items: ["TypeScript", "JavaScript", "PHP", "Java", "Ruby", "Kotlin", "Rust", "Elixir", "Lua"]
        },
        {
          name: "Frameworks & libs",
          items: [
            "Node.js",
            "Express.js",
            "Bun",
            "Elysia",
            "React",
            "Next.js",
            "React Native",
            "Expo",
            "Vite",
            "Vue.js",
            "TanStack Start",
            "Tailwind CSS",
            "Rails",
            "Laravel"
          ]
        },
        {
          name: "Data & messaging",
          items: [
            "PostgreSQL",
            "Redis",
            "RabbitMQ",
            "BullMQ",
            "Cloud Firestore",
            "Prisma",
            "Drizzle ORM",
            "MySQL",
            "MongoDB",
            "SQLite"
          ]
        },
        {
          name: "Infra & DevOps",
          items: [
            "AWS (S3)",
            "Docker",
            "Linux (Arch)",
            "Git",
            "CI/CD",
            "GitHub Actions",
            "Firebase",
            "Proxmox",
            "Nginx",
            "MinIO"
          ]
        },
        {
          name: "APIs, auth, payments & practices",
          items: [
            "REST APIs",
            "gRPC",
            "Microservices",
            "OIDC",
            "JWT",
            "2FA",
            "RBAC",
            "Stripe",
            "Pix",
            "Unit & integration testing",
            "Scrum"
          ]
        }
      ]
    },
    about: {
      heading: "About",
      body:
        "I've spent the past 3 years working independently under contract for clients in Brazil and abroad, usually as the sole or main developer on each product. My day-to-day work runs from database design and REST APIs to web or mobile interfaces, Docker, CI/CD and production operations. Along the way, I helped rebuild a data search platform that grew past 5,000 customers, shipped a price-comparison app to the App Store and Google Play, and worked on an AI-assisted K-12 learning platform for an international client. Node.js, TypeScript and PostgreSQL are my main tools, and I'm comfortable picking up other stacks and working fully in English.",
      facts: [
        { label: "Base", value: "Rio Grande do Sul, Brazil" },
        { label: "Education", value: "B.S. in Computer Science, Universidade Regional Integrada (2024 - 2027)" },
        { label: "Languages", value: "Native Portuguese, professional English" },
        { label: "Focus", value: "Backend APIs, Payments & Credits, Async Queues, Search & Data Modeling" }
      ]
    },
    security: {
      heading: "Learning to defend what I build",
      shippedLabel: "already in my work",
      learningLabel: "studying now",
      shipped: [
        {
          key: "identity",
          text:
            "Implemented a full OIDC Identity Provider with Authorization Code Flow, JWT, JWKS, token introspection, 2FA and session management.",
          href: "/projects/vianova"
        },
        {
          key: "credits",
          text:
            "Implemented transactional credit debits in PostgreSQL so accounts are charged only after a successful query, paired with JWT authentication and an admin panel with permissions.",
          href: "/#experience"
        },
        {
          key: "payments",
          text:
            "Implemented payments via Pix, card and boleto with automatic course unlock after confirmation, 30-day access plans, renewals and transactional emails.",
          href: "/#experience"
        },
        {
          key: "hardening",
          text:
            "Added per-module and per-account query limits, CAPTCHA, bot detection and security vulnerability fixes in production.",
          href: "/#experience"
        }
      ],
      learning: ["Offensive security & pentesting"]
    },
    blog: {
      heading: "Blog",
      intro: "What I build, learn and break along the way.",
      readMore: "Read post",
      ptOnly: "post in pt-BR",
      backToBlog: "Back to blog"
    },
    footer: {
      heading: "Let's build something?",
      copy: "Copy email",
      copied: "Copied",
      note:
        "Open only to 100% remote opportunities in Brazil or abroad as a Backend or Full Stack Software Engineer, working fully in English.",
      email: "eduardofabisiak@proton.me",
      socials: [
        { label: "GitHub", url: "https://github.com/fabisiakeduardo" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/eduardofabisiak" }
      ],
      location: "Rio Grande do Sul · Brazil",
      copyright: "$ echo \"© 2026 Eduardo Fabisiak\""
    },
    notFound: {
      error: "no such file or directory",
      hint: "This page doesn't exist, or hasn't been written yet.",
      back: "$ cd ~"
    }
  },
};

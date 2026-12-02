/* DIV — bilingual content (PT / EN).
   Each localized value is { pt, en }. Strings flagged as HTML in the page
   (hero lead, AI heading/body, quote) carry inline <b>/<em> and are rendered
   via dangerouslySetInnerHTML, mirroring the prototype's data-pt/data-en. */

export type Lang = "pt" | "en";
export type L = { pt: string; en: string };

export const nav = {
  links: [
    { href: "/diagnostico", label: { pt: "Diagnóstico", en: "Audit" } },
    { href: "/servicos", label: { pt: "Serviços", en: "Services" } },
    { href: "/portfolio", label: { pt: "Portfólio", en: "Work" } },
    { href: "/#process", label: { pt: "Processo", en: "Process" } },
    { href: "/sobre", label: { pt: "Sobre", en: "About" } },
    { href: "/contato", label: { pt: "Contato", en: "Contact" } },
  ] as { href: string; label: L }[],
  cta: { pt: "Fale conosco", en: "Get in touch" },
};

export const hero = {
  kicker: {
    pt: "Consultoria · Design Systems & Performance",
    en: "Consulting · Design Systems & Performance",
  },
  line1: { pt: "Design systems", en: "Design systems" },
  line2: { pt: "legíveis por", en: "readable by" },
  words: {
    pt: ["humanos", "máquinas", "agentes", "o time"],
    en: ["humans", "machines", "agents", "your team"],
  },
  lead: {
    pt: "Somos uma consultoria especializada em <b>Design Systems</b> e <b>performance de front-end</b>. Construímos as bases que aceleram o seu time — e os agentes de IA que codam ao lado dele.",
    en: "A consultancy specialised in <b>Design Systems</b> and <b>front-end performance</b>. We build the foundations that speed up your team — and the AI agents coding alongside it.",
  },
  ctaPrimary: { pt: "Iniciar diagnóstico", en: "Start an audit" },
  ctaSecondary: { pt: "Ver serviços", en: "See services" },
};

export const ticker: string[] = [
  "Design Tokens",
  "Core Web Vitals",
  "Component API",
  "WCAG 2.2 AA",
  "Storybook",
  "Agent-ready docs",
  "Theming",
  "Design Ops",
  "Legacy migration",
];

export const clients = {
  kicker: {
    pt: "Experiência em times de produto de",
    en: "Experience on product teams at",
  },
  /* Honest framing: these are brands whose product teams we built for, not DIV
     consulting contracts. The note below states the distinction explicitly so a
     prospect never has to discover it themselves. */
  note: {
    pt: "Marcas onde nossa engenharia atuou. Como consultoria, a DIV atende Activ8, Worten e Zeloclub.",
    en: "Brands our engineering worked for. As a consultancy, DIV serves Activ8, Worten and Zeloclub.",
  },
  row1: [
    { name: "Vodafone", logo: "/clients/vodafone.svg" },
    { name: "Ferrari", logo: "/clients/ferrari.svg" },
    { name: "Farfetch", logo: "/clients/farfetch.svg" },
    { name: "Ferragamo", logo: "/clients/ferragamo.svg" },
    { name: "Wella", logo: "/clients/wella.svg" },
    { name: "Worten", logo: "/clients/worten.svg" },
  ],
  row2: [
    { name: "Lilly", logo: "/clients/lilly.svg" },
    { name: "Sana", logo: "/clients/sana.svg" },
    { name: "Activ8", logo: "/clients/activ8.svg" },
    { name: "Zeloclub", logo: "/clients/zeloclub.svg" },
    { name: "Hurb", logo: "/clients/hurb.svg" },
    { name: "Q-Concursos", logo: "/clients/qconcursos.svg" },
  ],
};

export const services = {
  idx: "[ 01 — SERVIÇOS ]",
  title: {
    pt: "O que fazemos, com profundidade.",
    en: "What we do, in depth.",
  },
  note: {
    pt: "Seis frentes que cobrem o ciclo completo de um design system de alta performance — do diagnóstico à adoção.",
    en: "Six tracks covering the full lifecycle of a high-performance design system — from audit to adoption.",
  },
  items: [
    {
      num: "01",
      tag: { pt: "auditoria", en: "audit" },
      title: { pt: "Auditoria de Design System", en: "Design System Audit" },
      desc: {
        pt: "Mapeamos inconsistências, dívida de componentes e lacunas de tokens. Você recebe um diagnóstico acionável e priorizado.",
        en: "We map inconsistencies, component debt and token gaps. You get an actionable, prioritised diagnosis.",
      },
    },
    {
      num: "02",
      tag: { pt: "performance", en: "performance" },
      title: {
        pt: "Performance & Core Web Vitals",
        en: "Performance & Core Web Vitals",
      },
      desc: {
        pt: "LCP, INP e CLS no verde. Otimizamos bundle, renderização e fontes para o campo — não só no laboratório.",
        en: "LCP, INP and CLS in the green. We tune bundle, rendering and fonts for the field — not just the lab.",
      },
    },
    {
      num: "03",
      tag: { pt: "tokens", en: "tokens" },
      title: { pt: "Design Tokens", en: "Design Tokens" },
      desc: {
        pt: "Uma fonte única de verdade em tokens versionados. Tema, modo escuro e múltiplas marcas a partir da mesma base.",
        en: "A single source of truth in versioned tokens. Theming, dark mode and multi-brand from one base.",
      },
    },
    {
      num: "04",
      tag: { pt: "migração", en: "migration" },
      title: { pt: "Migração de legado", en: "Legacy Migration" },
      desc: {
        pt: "Do antigo ao moderno sem big bang. Estrangulamos o legado de forma incremental enquanto entregamos valor.",
        en: "From legacy to modern without a big bang. We strangle the old incrementally while shipping value.",
      },
    },
    {
      num: "05",
      tag: { pt: "design ops", en: "design ops" },
      title: { pt: "Design Ops", en: "Design Ops" },
      desc: {
        pt: "Governança, fluxo de contribuição e release do sistema. Processos que escalam junto com o time.",
        en: "Governance, contribution flow and releases. Processes that scale with the team.",
      },
    },
    {
      num: "06",
      tag: { pt: "treinamento", en: "enablement" },
      title: { pt: "Treinamento & Enablement", en: "Training & Enablement" },
      desc: {
        pt: "Capacitamos design e engenharia para manter e evoluir o sistema com autonomia depois que saímos.",
        en: "We enable design and engineering to maintain and evolve the system on their own after we leave.",
      },
    },
  ],
};

export const ai = {
  kicker: "AI-aligned",
  heading: {
    pt: "Entregas que o time <em>e os agentes</em> sabem ler.",
    en: "Deliverables your team <em>and the agents</em> can read.",
  },
  body: {
    pt: "Nossos design systems não são pensados só para o time técnico. Cada token, componente e documento é estruturado para também ser consumido por agentes de IA — acelerando o desenvolvimento e mantendo a consistência mesmo quando quem escreve o código é uma máquina.",
    en: "Our design systems aren't built for the engineering team alone. Every token, component and doc is structured to also be consumed by AI agents — speeding up delivery and keeping consistency even when a machine writes the code.",
  },
  list: [
    {
      pt: "Tokens semânticos no padrão W3C — máquinas e humanos partem da mesma verdade.",
      en: "Semantic tokens in the W3C standard — machines and humans share one truth.",
    },
    {
      pt: "APIs de componentes e docs legíveis por LLM.",
      en: "Component APIs and docs legible to LLMs.",
    },
    {
      pt: "Regras e exemplos que guiam a geração de código.",
      en: "Rules and examples that steer code generation.",
    },
    {
      pt: "Guardrails de marca e acessibilidade que o agente respeita.",
      en: "Brand and accessibility guardrails the agent respects.",
    },
  ] as L[],
};

export const stats = [
  {
    // Kept in sync with the figure quoted in docs/proposta-diagnostico-executivo.html.
    count: 40,
    dec: 0,
    unit: "%",
    label: { pt: "Redução média de LCP", en: "Avg. LCP reduction" },
  },
  {
    count: 100,
    dec: 0,
    unit: "%",
    label: {
      pt: "Core Web Vitals no verde",
      en: "Core Web Vitals in the green",
    },
  },
  {
    count: 3.2,
    dec: 1,
    unit: "k",
    label: {
      pt: "Tokens versionados entregues",
      en: "Versioned tokens shipped",
    },
  },
  {
    count: 12,
    dec: 0,
    unit: "+",
    label: {
      pt: "Design systems em produção",
      en: "Design systems in production",
    },
  },
];

export const process = {
  idx: "[ 03 — PROCESSO ]",
  title: { pt: "Do caos à adoção.", en: "From chaos to adoption." },
  note: {
    pt: "Um caminho enxuto, em quatro fases, desenhado para entregar valor desde a primeira semana.",
    en: "A lean four-phase path, designed to deliver value from week one.",
  },
  steps: [
    {
      n: "01",
      title: { pt: "Diagnóstico", en: "Diagnose" },
      desc: {
        pt: "Auditoria de UI, tokens, performance e fluxo de contribuição.",
        en: "Audit of UI, tokens, performance and contribution flow.",
      },
    },
    {
      n: "02",
      title: { pt: "Arquitetura", en: "Architect" },
      desc: {
        pt: "Definimos tokens, APIs de componentes e a base legível por máquina.",
        en: "We define tokens, component APIs and the machine-readable base.",
      },
    },
    {
      n: "03",
      title: { pt: "Implementação", en: "Build" },
      desc: {
        pt: "Construímos, documentamos e integramos ao seu stack e CI.",
        en: "We build, document and integrate into your stack and CI.",
      },
    },
    {
      n: "04",
      title: { pt: "Adoção", en: "Adopt" },
      desc: {
        pt: "Treinamento, governança e métricas para o sistema viver.",
        en: "Training, governance and metrics so the system lives on.",
      },
    },
  ],
};

export const quote = {
  text: {
    pt: "Um design system só importa se for <em>adotado</em>. Projetamos para a adoção — por pessoas e por máquinas.",
    en: "A design system only matters if it gets <em>adopted</em>. We design for adoption — by people and by machines.",
  },
  cite: { pt: "DIV — Princípio 01", en: "DIV — Principle 01" },
};

export const cta = {
  kicker: { pt: "Próximo passo", en: "Next step" },
  heading: { pt: "Vamos construir.", en: "Let's build." },
  sub: {
    pt: "Diga onde dói — DS inconsistente, performance ruim, ou um sistema pronto para a era dos agentes.",
    en: "Tell us where it hurts — an inconsistent DS, poor performance, or a system ready for the age of agents.",
  },
  button: { pt: "Iniciar conversa", en: "Start a conversation" },
};

export const footer = {
  offices: { pt: "Escritórios", en: "Offices" },
  studio: { pt: "Estúdio", en: "Studio" },
  connect: { pt: "Conecte-se", en: "Connect" },
  newsletter: "Newsletter",
  newsletterNote: {
    pt: "Notas sobre design systems, performance e IA aplicada ao front-end.",
    en: "Notes on design systems, performance and AI applied to the front-end.",
  },
  emailPlaceholder: { pt: "seu@email.com", en: "you@email.com" },
  tagline: {
    pt: "Design Systems & Front-end Performance",
    en: "Design Systems & Front-end Performance",
  },
};

/* ============================================================
   Inner page: Serviços
   ============================================================ */
export const servicesPage = {
  kicker: { pt: "Serviços", en: "Services" },
  // <br/> rendered explicitly in the view
  titleA: { pt: "Tudo para um", en: "Everything a real" },
  titleB: { pt: "DS de verdade.", en: "design system needs." },
  lead: {
    pt: "Da auditoria à adoção. Trabalhamos no ponto onde design, engenharia e — agora — agentes de IA se encontram.",
    en: "From audit to adoption. We work where design, engineering and — now — AI agents meet.",
  },
  rows: [
    {
      ix: "01",
      title: { pt: "Auditoria de Design System", en: "Design System Audit" },
      desc: {
        pt: "Um raio-x do seu sistema: inconsistências visuais, dívida de componentes, lacunas de tokens e gargalos no fluxo de contribuição.",
        en: "An X-ray of your system: visual inconsistencies, component debt, token gaps and bottlenecks in the contribution flow.",
      },
      bullets: [
        { pt: "Inventário de componentes & UI audit", en: "Component inventory & UI audit" },
        { pt: "Mapa de dívida e prioridades", en: "Debt map & priorities" },
        { pt: "Relatório acionável + roadmap", en: "Actionable report + roadmap" },
      ] as L[],
    },
    {
      ix: "02",
      title: {
        pt: "Performance & Core Web Vitals",
        en: "Performance & Core Web Vitals",
      },
      desc: {
        pt: "Levamos LCP, INP e CLS para o verde — com foco em dados de campo, não só em métricas de laboratório. Bundle, render, fontes e imagens sob controle.",
        en: "We bring LCP, INP and CLS into the green — focused on field data, not just lab metrics. Bundle, render, fonts and images under control.",
      },
      bullets: [
        { pt: "Diagnóstico de campo (CrUX/RUM)", en: "Field diagnosis (CrUX/RUM)" },
        { pt: "Otimização de bundle & rendering", en: "Bundle & rendering optimisation" },
        { pt: "Budget de performance no CI", en: "Performance budget in CI" },
      ] as L[],
    },
    {
      ix: "03",
      title: { pt: "Design Tokens", en: "Design Tokens" },
      desc: {
        pt: "Uma fonte única de verdade em tokens versionados, no padrão W3C. Theming, modo escuro e multi-marca a partir da mesma base — legível por humanos e por máquinas.",
        en: "A single source of truth in versioned, W3C-standard tokens. Theming, dark mode and multi-brand from one base — readable by humans and machines.",
      },
      bullets: [
        { pt: "Arquitetura de tokens semânticos", en: "Semantic token architecture" },
        { pt: "Pipeline (Style Dictionary)", en: "Pipeline (Style Dictionary)" },
        { pt: "Theming & multi-marca", en: "Theming & multi-brand" },
      ] as L[],
    },
    {
      ix: "04",
      title: { pt: "Migração de legado", en: "Legacy Migration" },
      desc: {
        pt: "Do antigo ao moderno sem big bang. Aplicamos o padrão strangler para migrar de forma incremental, entregando valor a cada sprint e sem congelar o produto.",
        en: "From legacy to modern without a big bang. We apply the strangler pattern to migrate incrementally, shipping value each sprint without freezing the product.",
      },
      bullets: [
        { pt: "Estratégia incremental (strangler)", en: "Incremental strategy (strangler)" },
        { pt: "Codemods & automação", en: "Codemods & automation" },
        { pt: "Coexistência legado ⇄ novo", en: "Legacy ⇄ new coexistence" },
      ] as L[],
    },
    {
      ix: "05",
      title: { pt: "Design Ops", en: "Design Ops" },
      desc: {
        pt: "Governança, fluxo de contribuição, versionamento e release do sistema. Definimos rituais e ferramentas para o DS escalar junto com o time, não contra ele.",
        en: "Governance, contribution flow, versioning and releases. We define rituals and tooling so the DS scales with the team, not against it.",
      },
      bullets: [
        { pt: "Modelo de governança", en: "Governance model" },
        { pt: "Versionamento & changelog", en: "Versioning & changelog" },
        { pt: "Métricas de adoção", en: "Adoption metrics" },
      ] as L[],
    },
    {
      ix: "06",
      title: { pt: "Treinamento & Enablement", en: "Training & Enablement" },
      desc: {
        pt: "Capacitamos design e engenharia para manter e evoluir o sistema com autonomia — inclusive ensinando o time a trabalhar com agentes de IA sobre a base que construímos.",
        en: "We enable design and engineering to maintain and evolve the system independently — including teaching the team to work with AI agents on the base we built.",
      },
      bullets: [
        { pt: "Workshops hands-on", en: "Hands-on workshops" },
        { pt: "Playbooks & documentação", en: "Playbooks & documentation" },
        { pt: "Onboarding para agentes de IA", en: "AI-agent onboarding" },
      ] as L[],
    },
  ],
  cta: {
    kicker: { pt: "Por onde começar", en: "Where to start" },
    heading: { pt: "Comece pela auditoria.", en: "Start with an audit." },
    sub: {
      pt: "Em poucas semanas você sai com um diagnóstico claro e um plano priorizado — sem compromisso de longo prazo.",
      en: "In a few weeks you walk away with a clear diagnosis and a prioritised plan — no long-term commitment.",
    },
    button: { pt: "Solicitar diagnóstico", en: "Request an audit" },
  },
};

/* ============================================================
   Inner page: Diagnóstico (entry offer)

   Kept deliberately in lockstep with docs/proposta-diagnostico-executivo.html.
   A prospect reads this page and then receives that PDF; if the two drift on
   scope, price or deadline, the mismatch reads as sloppiness at exactly the
   moment they are deciding. Change both or neither.
   ============================================================ */

/* Booking link. Leave empty and the page falls back to the contact form only.

   This is the direct event-type URL, not the Cal.com profile page: the profile
   makes the visitor pick a duration first, which is a click we don't need.
   The `-p2t7in` suffix is Cal.com's auto-generated username. If it gets renamed
   under Settings > My Account > Profile, update this constant in the same
   breath rather than assuming the old handle still resolves. */
export const bookingUrl = "https://cal.com/div-tecnologia-p2t7in/30min";

export const diagnosticoPage = {
  kicker: { pt: "Oferta de entrada", en: "Entry offer" },
  titleLines: {
    pt: ["Um diagnóstico", "que termina com", "código instalado."],
    en: ["An audit that ends", "with code", "installed."],
  },
  lead: {
    pt: "Seu time entrega com IA agora: a velocidade subiu e a consistência caiu. Em 1 a 2 semanas <b>instalamos no seu repositório</b> a base que humanos e agentes leem do mesmo jeito.",
    en: "Your team ships with AI now: velocity went up and consistency went down. In 1 to 2 weeks we <b>install in your repository</b> the foundation humans and agents read the same way.",
  },
  facts: [
    {
      label: { pt: "Prazo", en: "Timeline" },
      value: { pt: "1 a 2 semanas", en: "1 to 2 weeks" },
    },
    {
      label: { pt: "Investimento", en: "Investment" },
      value: { pt: "R$ 3,5k a 6k", en: "R$ 3.5k to 6k" },
    },
    {
      label: { pt: "Formato", en: "Format" },
      value: { pt: "Remoto", en: "Remote" },
    },
  ],

  problemIdx: "[ 01 — O PROBLEMA ]",
  problemTitle: { pt: "Onde costuma doer.", en: "Where it usually hurts." },
  problemNote: {
    pt: "O agente não infere o seu padrão. Ele inventa um, na velocidade da IA.",
    en: "The agent doesn't infer your standard. It invents one, at AI speed.",
  },
  pains: [
    {
      pt: "<b>Retrabalho de UI</b>: o gerado está quase certo, e alguém reescreve.",
      en: "<b>UI rework</b>: the output is almost right, and someone rewrites it.",
    },
    {
      pt: "<b>Valores hardcoded</b> voltando ao código a cada tela nova.",
      en: "<b>Hardcoded values</b> creeping back in with every new screen.",
    },
    {
      pt: "<b>Dívida de componentes</b> e tokens sem fonte única de verdade.",
      en: "<b>Component debt</b> and tokens with no single source of truth.",
    },
    {
      pt: "<b>Core Web Vitals no vermelho</b>, afetando conversão e SEO.",
      en: "<b>Core Web Vitals in the red</b>, hurting conversion and SEO.",
    },
  ] as L[],

  deliverIdx: "[ 02 — O QUE VOCÊ RECEBE ]",
  deliverTitle: {
    pt: "Quatro artefatos, não quatro slides.",
    en: "Four artefacts, not four slides.",
  },
  deliverables: [
    {
      ix: "01",
      title: {
        pt: "Kit agent-ready, instalado via pull request",
        en: "Agent-ready kit, installed via pull request",
      },
      desc: {
        pt: "O núcleo da entrega, e o que fica com você depois que saímos. Não é anexo de e-mail: é um PR no seu repositório, revisável pelo seu time.",
        en: "The core of the delivery, and what stays with you after we leave. Not an email attachment: a PR in your repository, reviewable by your team.",
      },
      bullets: [
        { pt: "Tokens semânticos no padrão W3C (JSON)", en: "Semantic tokens, W3C standard (JSON)" },
        { pt: "Specs executáveis de componentes", en: "Executable component specs" },
        { pt: "AGENTS.md · llms.txt · Figma Code Connect", en: "AGENTS.md · llms.txt · Figma Code Connect" },
      ] as L[],
    },
    {
      ix: "02",
      title: {
        pt: "Demonstração ao vivo com o seu código",
        en: "Live demo on your own code",
      },
      desc: {
        pt: "No último dia abrimos o agente na frente do time e geramos um componente novo a partir da sua base, on-brand e usando os seus tokens.",
        en: "On the last day we open the agent in front of your team and generate a new component from your own base, on-brand and using your tokens.",
      },
      bullets: [
        { pt: "Antes e depois, medido", en: "Before and after, measured" },
        { pt: "Quantos valores saem fora do sistema", en: "How many values land outside the system" },
        { pt: "Com o time na sala", en: "With the team in the room" },
      ] as L[],
    },
    {
      ix: "03",
      title: {
        pt: "Auditoria de Design System e Performance",
        en: "Design System and Performance audit",
      },
      desc: {
        pt: "Onde a marca se quebra e o que padronizar primeiro, mais os pontos de performance com maior impacto em conversão.",
        en: "Where the brand breaks and what to standardise first, plus the performance issues with the biggest impact on conversion.",
      },
      bullets: [
        { pt: "Inconsistências e dívida de componentes", en: "Inconsistencies and component debt" },
        { pt: "Lacunas de tokens", en: "Token gaps" },
        { pt: "LCP, INP e CLS em campo", en: "LCP, INP and CLS in the field" },
      ] as L[],
    },
    {
      ix: "04",
      title: { pt: "Roadmap priorizado", en: "Prioritised roadmap" },
      desc: {
        pt: "Um plano sequenciado por impacto x esforço, pronto para virar execução com o seu time ou com a DIV.",
        en: "A plan sequenced by impact x effort, ready to become execution with your team or with DIV.",
      },
      bullets: [
        { pt: "Quick wins primeiro", en: "Quick wins first" },
        { pt: "Visão de médio prazo", en: "Medium-term view" },
        { pt: "Estimativa de esforço", en: "Effort estimate" },
      ] as L[],
    },
  ],

  howIdx: "[ 03 — COMO FUNCIONA ]",
  howTitle: { pt: "Quatro passos.", en: "Four steps." },
  steps: [
    {
      n: "01",
      title: { pt: "Kickoff", en: "Kickoff" },
      desc: {
        pt: "Alinhamento de objetivos e acesso ao código, design e métricas.",
        en: "Goal alignment and access to code, design and metrics.",
      },
    },
    {
      n: "02",
      title: { pt: "Auditoria", en: "Audit" },
      desc: {
        pt: "Análise de DS, tokens, performance e fluxo de contribuição.",
        en: "Analysis of DS, tokens, performance and contribution flow.",
      },
    },
    {
      n: "03",
      title: { pt: "Instalação", en: "Install" },
      desc: {
        pt: "Kit agent-ready aberto em PR no seu repo, mais o roadmap priorizado.",
        en: "Agent-ready kit opened as a PR in your repo, plus the prioritised roadmap.",
      },
    },
    {
      n: "04",
      title: { pt: "Demo ao vivo", en: "Live demo" },
      desc: {
        pt: "Agente gerando componente on-brand a partir da sua base, com o time na sala.",
        en: "Agent generating an on-brand component from your base, with the team in the room.",
      },
    },
  ],

  priceIdx: "[ 04 — INVESTIMENTO ]",
  priceTitle: { pt: "Comece pelo diagnóstico.", en: "Start with the audit." },
  tiers: [
    {
      stage: { pt: "Passo 1 · Diagnóstico", en: "Step 1 · Audit" },
      name: { pt: "Diagnóstico Executivo", en: "Executive Audit" },
      value: "R$ 3,5–6k",
      per: null as L | null,
      lead: true,
      note: {
        pt: "Kit instalado, auditoria e roadmap. Valor único, 1 a 2 semanas.",
        en: "Kit installed, audit and roadmap. One-off, 1 to 2 weeks.",
      },
    },
    {
      stage: { pt: "Passo 2 · Execução", en: "Step 2 · Build" },
      name: { pt: "Implementação de Design System", en: "Design System Implementation" },
      value: "R$ 18–45k",
      per: null as L | null,
      lead: false,
      note: {
        pt: "Construção e adoção do sistema, conforme o escopo do roadmap.",
        en: "Building and adoption of the system, per the roadmap scope.",
      },
    },
    {
      stage: { pt: "Passo 3 · Evolução", en: "Step 3 · Evolve" },
      name: { pt: "Retainer de continuidade", en: "Continuity retainer" },
      value: "R$ 4–10k",
      per: { pt: "/mês", en: "/mo" } as L | null,
      lead: false,
      note: {
        pt: "Governança, evolução e suporte contínuo do sistema.",
        en: "Governance, evolution and ongoing support of the system.",
      },
    },
  ],
  priceBadge: { pt: "Comece aqui", en: "Start here" },
  creditNote: {
    pt: "<b>Risco zero na decisão:</b> se você seguir para a Implementação em até <b>30 dias</b>, o valor do Diagnóstico é <b>abatido integralmente</b>. Ele deixa de ser um custo e vira a primeira parcela. As faixas se ajustam ao porte, e o Diagnóstico continua independente.",
    en: "<b>Zero risk on the decision:</b> move to Implementation within <b>30 days</b> and the Audit fee is <b>credited in full</b>. It stops being a cost and becomes the first instalment. Ranges adjust to size, and the Audit stays independent.",
  },

  cta: {
    kicker: { pt: "Próximo passo", en: "Next step" },
    heading: { pt: "Vamos diagnosticar.", en: "Let's diagnose." },
    sub: {
      pt: "Numa conversa de 30 minutos definimos escopo e início. Sem apresentação de vendas.",
      en: "In a 30-minute conversation we define scope and start date. No sales deck.",
    },
    book: { pt: "Agendar 30 min", en: "Book 30 min" },
    write: { pt: "Escrever para a DIV", en: "Write to DIV" },
  },
};

/* ============================================================
   Inner page: Sobre
   ============================================================ */
export const aboutPage = {
  kicker: { pt: "Sobre", en: "About" },
  titleLines: {
    pt: ["Um estúdio", "obcecado por", "consistência."],
    en: ["A studio", "obsessed with", "consistency."],
  },
  lead: {
    pt: "A DIV nasceu construindo produtos para marcas exigentes. Hoje somos uma consultoria focada no que faz esses produtos durarem: design systems sólidos e front-ends rápidos.",
    en: "DIV started out building products for demanding brands. Today we're a consultancy focused on what makes those products last: solid design systems and fast front-ends.",
  },
  manifestoIdx: "[ MANIFESTO ]",
  manifestoHeading: {
    pt: ["A consistência", "virou requisito", "de máquina."],
    en: ["Consistency is now", "a machine", "requirement."],
  },
  manifesto: [
    {
      pt: "Por anos, um design system existiu para alinhar pessoas: designers, devs e produto falando a mesma língua. Esse problema continua — mas surgiu um novo consumidor do seu sistema.",
      en: "For years, a design system existed to align people: designers, devs and product speaking the same language. That problem remains — but a new consumer of your system has arrived.",
    },
    {
      pt: "<b>Os agentes de IA agora escrevem código no seu produto.</b> Eles só mantêm a consistência se o sistema for explícito, semântico e legível por máquina. É exatamente aí que trabalhamos: bases que humanos e agentes entendem do mesmo jeito.",
      en: "<b>AI agents now write code in your product.</b> They only keep things consistent if the system is explicit, semantic and machine-readable. That's exactly where we work: foundations humans and agents understand the same way.",
    },
    {
      pt: "Não vendemos horas. Vendemos sistemas que continuam de pé depois que vamos embora.",
      en: "We don't sell hours. We sell systems that keep standing after we're gone.",
    },
  ] as L[],
  principlesIdx: "[ PRINCÍPIOS ]",
  principlesTitle: { pt: "Como pensamos.", en: "How we think." },
  principles: [
    {
      ix: "01",
      title: { pt: "Adoção > entrega", en: "Adoption > delivery" },
      desc: {
        pt: "Um componente que ninguém usa é dívida. Projetamos para ser adotado — por pessoas e por agentes.",
        en: "A component nobody uses is debt. We design for adoption — by people and by agents.",
      },
    },
    {
      ix: "02",
      title: { pt: "Explícito vence", en: "Explicit wins" },
      desc: {
        pt: "Tokens semânticos, APIs claras e docs sem ambiguidade. O que é explícito, a máquina respeita.",
        en: "Semantic tokens, clear APIs and unambiguous docs. What's explicit, the machine respects.",
      },
    },
    {
      ix: "03",
      title: { pt: "Performance é design", en: "Performance is design" },
      desc: {
        pt: "Velocidade não é detalhe de engenharia. É experiência. Medimos em campo, não só no lab.",
        en: "Speed isn't an engineering detail. It's experience. We measure in the field, not just the lab.",
      },
    },
    {
      ix: "04",
      title: { pt: "Sem big bang", en: "No big bang" },
      desc: {
        pt: "Migrações grandes morrem grandes. Entregamos valor incremental, sprint após sprint.",
        en: "Big migrations die big. We deliver incremental value, sprint after sprint.",
      },
    },
    {
      ix: "05",
      title: { pt: "Autonomia no fim", en: "Autonomy at the end" },
      desc: {
        pt: "Nosso melhor resultado é o seu time não precisar mais de nós. Documentamos e ensinamos.",
        en: "Our best outcome is your team not needing us anymore. We document and we teach.",
      },
    },
    {
      ix: "06",
      title: { pt: "Marca importa", en: "Brand matters" },
      desc: {
        pt: "Trabalhamos com marcas de luxo e percepção altíssima. Cada pixel carrega reputação.",
        en: "We work with luxury, high-perception brands. Every pixel carries reputation.",
      },
    },
  ],
  /* Founder block: at this price point the buyer is buying judgement, and
     judgement has a name. Being one senior engineer is the differentiator, not
     something to hide behind a plural voice. */
  founderIdx: "[ QUEM FAZ ]",
  founderName: "Isaac Vianna",
  founderRole: {
    pt: "Fundador · Engenheiro de front-end",
    en: "Founder · Front-end engineer",
  },
  founderBio: [
    {
      pt: "Mais de 10 anos construindo front-end de produto. Passei por times de engenharia da Vodafone, Farfetch, Ferrari, Worten e Wella, quase sempre no mesmo ponto: onde o design system encosta no código de produção e alguma coisa quebra.",
      en: "Over 10 years building product front-ends. I've worked on engineering teams at Vodafone, Farfetch, Ferrari, Worten and Wella, almost always at the same spot: where the design system meets production code and something breaks.",
    },
    {
      pt: "A DIV nasceu dessa observação. Só que o problema mudou de forma: hoje os agentes de IA escrevem código no seu produto todo dia, e eles só respeitam o sistema se o sistema for explícito. É exatamente isso que eu construo.",
      en: "DIV came out of that observation. Except the problem changed shape: AI agents now write code in your product every day, and they only respect the system if the system is explicit. That's exactly what I build.",
    },
    {
      pt: "<b>Você fala comigo do primeiro e-mail à última entrega.</b> Sem camada de atendimento, sem repasse para júnior, sem telefone sem fio entre quem vendeu e quem executa.",
      en: "<b>You talk to me from the first email to the last delivery.</b> No account layer, no handoff to a junior, no broken telephone between whoever sold it and whoever builds it.",
    },
  ] as L[],
  founderLinks: [
    { label: "GitHub ↗", href: "https://github.com/CodeTheApp" },
  ],
  whereIdx: "[ ONDE ESTAMOS ]",
  whereTitle: {
    pt: ["Dois fusos,", "um sistema."],
    en: ["Two time zones,", "one system."],
  },
  whereNote: {
    pt: "Operamos entre Brasil e Portugal, atendendo times na América Latina e na Europa.",
    en: "We operate between Brazil and Portugal, serving teams across Latin America and Europe.",
  },
  /* City-level only. The street addresses that used to live here are residential;
     publishing them on the open web is a privacy risk with no selling benefit. */
  offices: [
    {
      ix: "BR",
      city: "Rio de Janeiro",
      addr: "Brasil\nAtendimento remoto · fuso BRT",
    },
    {
      ix: "PT",
      city: "Leiria",
      addr: "Portugal\nAtendimento remoto · fuso WET",
    },
  ],
  cta: {
    kicker: { pt: "Vamos trabalhar juntos", en: "Let's work together" },
    heading: { pt: "Bora?", en: "Shall we?" },
    sub: {
      pt: "Conte o desafio do seu produto. A primeira conversa é sempre por nossa conta.",
      en: "Tell us your product's challenge. The first conversation is always on us.",
    },
    button: { pt: "Falar com a DIV", en: "Talk to DIV" },
  },
};

/* ============================================================
   Inner page: Contato
   ============================================================ */
export const contactPage = {
  kicker: { pt: "Contato", en: "Contact" },
  titleLines: {
    pt: ["Conte sobre", "seu projeto."],
    en: ["Tell us about", "your project."],
  },
  lead: {
    pt: "Resposta em até 1 dia útil. Sem formulário interminável — só o essencial para entendermos o desafio.",
    en: "We reply within one business day. No endless form — just what we need to understand the challenge.",
  },
  form: {
    name: { pt: "Nome", en: "Name" },
    namePlaceholder: { pt: "Como podemos te chamar?", en: "What should we call you?" },
    company: { pt: "Empresa", en: "Company" },
    companyPlaceholder: { pt: "Onde você trabalha", en: "Where you work" },
    email: { pt: "E-mail", en: "Email" },
    emailPlaceholder: { pt: "voce@empresa.com", en: "you@company.com" },
    help: { pt: "No que podemos ajudar?", en: "What can we help with?" },
    chips: [
      { pt: "Auditoria de DS", en: "DS Audit" },
      { pt: "Performance", en: "Performance" },
      { pt: "Tokens", en: "Tokens" },
      { pt: "Migração", en: "Migration" },
      { pt: "Design Ops", en: "Design Ops" },
      { pt: "Treinamento", en: "Training" },
    ] as L[],
    more: { pt: "Conte um pouco mais", en: "Tell us a bit more" },
    morePlaceholder: {
      pt: "Qual o estado atual do seu DS / front-end e o que você quer alcançar?",
      en: "What's the current state of your DS / front-end and what do you want to achieve?",
    },
    submit: { pt: "Enviar mensagem", en: "Send message" },
  },
  aside: {
    emailDirect: { pt: "Escreva direto", en: "Email us directly" },
    offices: { pt: "Escritórios", en: "Offices" },
    connect: { pt: "Conecte-se", en: "Connect" },
    responseTime: { pt: "Tempo de resposta", en: "Response time" },
    responseNote: {
      pt: "Até 1 dia útil — geralmente bem menos.",
      en: "Within one business day — usually much less.",
    },
  },
};

/* ============================================================
   Feedback (toasts + form validation) — PT/EN
   ============================================================ */
export const feedback = {
  newsletterSuccess: { pt: "Inscrição enviada com sucesso!", en: "Subscription sent!" },
  newsletterError: { pt: "Erro ao enviar. Tente novamente.", en: "Failed to send. Try again." },
  contactSuccess: {
    pt: "Obrigado pelo contato! Em breve retornaremos.",
    en: "Thanks for reaching out! We'll get back soon.",
  },
  contactError: { pt: "Erro ao enviar. Tente novamente.", en: "Failed to send. Try again." },
  invalidEmail: { pt: "E-mail inválido", en: "Invalid email" },
  required: { pt: "Campo obrigatório", en: "Required field" },
  sending: { pt: "Enviando…", en: "Sending…" },
};

/* ============================================================
   Portfolio: products DIV designed and built end to end
   ============================================================ */
export type Project = {
  slug: string;
  name: string;
  kind: L;
  url: string;
  domain: string;
  image: string;
  alt: L;
  summary: L;
  desc: L;
  bullets: L[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "div-deck",
    name: "DIV Deck",
    kind: { pt: "Hardware · app desktop · firmware", en: "Hardware · desktop app · firmware" },
    url: "https://deck.divtecnologia.com.br",
    domain: "deck.divtecnologia.com.br",
    image: "/portfolio/div-deck.webp",
    alt: {
      pt: "DIV Deck MX na mesa, com as teclas iluminadas e a tela OLED",
      en: "DIV Deck MX on a desk, with lit keys and its OLED screen",
    },
    summary: {
      pt: "Controlador de atalhos com 15 teclas e um app que troca o perfil conforme o app em foco.",
      en: "A 15-key shortcut controller with an app that switches profiles to match the app in focus.",
    },
    desc: {
      pt: "Produto próprio, do circuito ao site. Três modelos (teclas mecânicas, tela de toque de 4\" e de 4,3\") usam o mesmo app para macOS e Windows, que manda atalhos, abre apps, grava macros e mantém o firmware dos decks atualizado pelo cabo USB.",
      en: "Our own product, from the circuit board to the website. Three models (mechanical keys, a 4\" and a 4.3\" touchscreen) share one app for macOS and Windows that sends shortcuts, opens apps, records macros and keeps the decks' firmware up to date over USB.",
    },
    bullets: [
      { pt: "App desktop em Rust e React, com atualização automática", en: "Desktop app in Rust and React, with auto-updates" },
      { pt: "Firmware para ESP32 e placa de circuito própria", en: "ESP32 firmware and a custom circuit board" },
      { pt: "Caixas e peças desenhadas para impressão 3D", en: "Enclosures and parts designed for 3D printing" },
      { pt: "Site com o produto em 3D interativo", en: "Website with an interactive 3D product" },
    ],
    tags: ["Tauri", "Rust", "React", "ESP32", "C++", "Three.js"],
  },
  {
    slug: "reve",
    name: "Revê",
    kind: { pt: "SaaS · retrospectivas de time", en: "SaaS · team retrospectives" },
    url: "https://reve.divtecnologia.com.br",
    domain: "reve.divtecnologia.com.br",
    image: "/portfolio/reve.webp",
    alt: { pt: "Página inicial do Revê com um quadro de retrospectiva", en: "Revê home page with a retrospective board" },
    summary: {
      pt: "Retrospectivas ao vivo para times que se reúnem em chamada.",
      en: "Live retrospectives for teams that meet on a call.",
    },
    desc: {
      pt: "Cada pessoa escreve em segredo, os cartões viram juntos e a conversa termina em ações com responsável e data, que voltam na retro seguinte. Pensado para que ninguém ancore a sala e todo mundo participe.",
      en: "Everyone writes in private, the cards flip together and the discussion ends in actions with an owner and a date that come back at the next retro. Built so no one anchors the room and everyone takes part.",
    },
    bullets: [
      { pt: "Anonimato garantido no banco de dados, até para quem facilita", en: "Anonymity enforced in the database, even from the facilitator" },
      { pt: "Votação oculta, oito modelos e jogos de aquecimento", en: "Hidden voting, eight templates and warm-up games" },
      { pt: "Convidados entram por link, sem criar conta", en: "Guests join from a link, no account needed" },
      { pt: "Interface em sete idiomas", en: "Interface in seven languages" },
    ],
    tags: ["Realtime", "i18n", "Privacy by design"],
  },
  {
    slug: "zeloclub",
    name: "Zeloclub",
    kind: { pt: "Marketplace · cuidado em casa", en: "Marketplace · home care" },
    url: "https://zeloclub.com.br",
    domain: "zeloclub.com.br",
    image: "/portfolio/zeloclub.webp",
    alt: { pt: "Página inicial do Zeloclub: encontre cuidadores para a sua rotina", en: "Zeloclub home page: find caregivers for your routine" },
    summary: {
      pt: "Marketplace que aproxima famílias e cuidadores.",
      en: "A marketplace that brings families and caregivers together.",
    },
    desc: {
      pt: "Famílias publicam vagas com rotina, região e horários e comparam perfis de cuidadores; cuidadores se candidatam ou respondem a convites. A confiança é o produto: verificação de identidade e certificados separada do que é autodeclarado, e dados sensíveis fora dos perfis públicos.",
      en: "Families post jobs with the routine, area and hours and compare caregiver profiles; caregivers apply or answer invitations. Trust is the product: identity and certificate checks kept apart from self-declared experience, and sensitive data kept out of public profiles.",
    },
    bullets: [
      { pt: "Vagas, candidaturas, convites e propostas num só lugar", en: "Jobs, applications, invitations and offers in one place" },
      { pt: "Chat ligado a cada vaga", en: "Chat tied to each job" },
      { pt: "Verificação feita pelo backoffice", en: "Verification handled by the back office" },
      { pt: "Denúncia, bloqueio e central de ajuda", en: "Reporting, blocking and a help centre" },
    ],
    tags: ["Marketplace", "Backoffice", "APIs"],
  },
  {
    slug: "zeloclub-care",
    name: "Zeloclub Care",
    kind: { pt: "SaaS B2B · gestão do cuidado", en: "B2B SaaS · care management" },
    url: "https://care.zeloclub.com.br",
    domain: "care.zeloclub.com.br",
    image: "/portfolio/zeloclub-care.webp",
    alt: { pt: "Página do Zeloclub Care com o painel da clínica e o app do cuidador", en: "Zeloclub Care page with the clinic dashboard and the caregiver app" },
    summary: {
      pt: "Gestão de clínicas, casas de repouso e home cares, no Brasil e em Portugal.",
      en: "Management for clinics, care homes and home care companies, in Brazil and Portugal.",
    },
    desc: {
      pt: "Substitui planilhas, grupos de WhatsApp e cadernos por três frentes ligadas: o painel da clínica, o app do cuidador e o app da família. Cada registro fica com autor, hora e versão.",
      en: "Replaces spreadsheets, WhatsApp groups and paper logs with three connected parts: the clinic dashboard, the caregiver app and the family app. Every entry keeps its author, time and version.",
    },
    bullets: [
      { pt: "Escalas com arrastar e soltar e alerta de turnos descobertos", en: "Drag-and-drop rosters that flag uncovered shifts" },
      { pt: "App do cuidador que funciona sem internet", en: "Caregiver app that works offline" },
      { pt: "Linha do tempo do dia para a família", en: "A daily timeline for the family" },
      { pt: "LGPD e RGPD desde a base, dados na União Europeia", en: "LGPD and GDPR by design, data hosted in the EU" },
    ],
    tags: ["SaaS", "Offline-first PWA", "LGPD / GDPR"],
  },
  {
    slug: "casa-giardino",
    name: "Casa Giardino",
    kind: { pt: "E-commerce · loja de plantas", en: "E-commerce · plant shop" },
    url: "https://casagiardino.com.br",
    domain: "casagiardino.com.br",
    image: "/portfolio/casa-giardino.webp",
    alt: { pt: "Página inicial da Casa Giardino: um pouco do quintal na sua casa", en: "Casa Giardino home page: a bit of the garden in your home" },
    summary: {
      pt: "Loja de plantas em Brasília, do quintal para a sua casa.",
      en: "A plant shop in Brasília, from the garden to your home.",
    },
    desc: {
      pt: "Catálogo, loja e painel de gestão para um viveiro de quintal. Cada planta mostra foto, preço e cuidados, e o cliente escolhe entre retirada agendada e entrega no Distrito Federal.",
      en: "Catalogue, shop and admin panel for a backyard nursery. Each plant shows a photo, the price and how to care for it, and customers choose between a booked pickup and delivery across the Federal District.",
    },
    bullets: [
      { pt: "Filtros por luz, rega e plantas seguras para pets", en: "Filters by light, watering and pet-safe plants" },
      { pt: "Passeio virtual pelo quintal", en: "A virtual walk through the garden" },
      { pt: "Carrinho com reserva da peça enquanto o pagamento é feito", en: "Cart that holds the item while payment goes through" },
      { pt: "Painel para a dona gerir plantas e pedidos", en: "Admin panel for the owner to manage plants and orders" },
    ],
    tags: ["E-commerce", "Catalog", "Admin"],
  },
];

export const portfolio = {
  idx: "[ 02 — PORTFÓLIO ]",
  title: { pt: "Produtos que construímos.", en: "Products we built." },
  note: {
    pt: "Do firmware ao SaaS: produtos próprios e de parceiros, desenhados e desenvolvidos pela DIV de ponta a ponta.",
    en: "From firmware to SaaS: our own products and partners', designed and built end to end by DIV.",
  },
  more: { pt: "Ver o portfólio", en: "See the work" },
  visit: { pt: "Visitar", en: "Visit" },
};

export const portfolioPage = {
  kicker: { pt: "Portfólio", en: "Work" },
  titleA: { pt: "Do protótipo", en: "From prototype" },
  titleB: { pt: "ao produto no ar.", en: "to product live." },
  lead: {
    pt: "Hardware, apps desktop, marketplaces, SaaS e lojas: tudo desenhado, desenvolvido e mantido pela DIV, do produto ao deploy.",
    en: "Hardware, desktop apps, marketplaces, SaaS and shops: all designed, built and maintained by DIV, from product to deploy.",
  },
  delivered: { pt: "O que entregamos", en: "What we delivered" },
  visit: { pt: "Visitar o site", en: "Visit the site" },
  cta: {
    kicker: { pt: "Próximo passo", en: "Next step" },
    heading: { pt: "O próximo pode ser o seu.", en: "The next one could be yours." },
    sub: {
      pt: "Conte o que você quer colocar no ar. Respondemos com um caminho claro e um prazo realista.",
      en: "Tell us what you want to ship. We'll reply with a clear path and a realistic timeline.",
    },
    button: { pt: "Iniciar conversa", en: "Start a conversation" },
  },
};

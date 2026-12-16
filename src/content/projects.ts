import type { Locale } from "@/i18n/config";

// A text that exists in every language. Record<Locale, string> makes
// TypeScript reject a project that is missing a translation.
type Localized = Record<Locale, string>;

export type Project = {
  slug: string; // used in the URL: /en/projects/<slug>
  title: string; // product names are not translated
  year: number;
  stack: string[];
  github: string;
  live?: string; // optional: shown only when the project is deployed
  // Optional screenshots (in /public). Without a cover, the typographic
  // placeholder is shown.
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  summary: Localized;
  problem: Localized;
  decisions: { title: Localized; text: Localized }[];
};

export type ProjectImage = { src: string; width: number; height: number; alt: Localized };

// Order = order on the home page. The first one is featured (full width).
export const projects: Project[] = [
  {
    slug: "breakpoint",
    title: "Breakpoint",
    year: 2026,
    stack: ["Next.js", "React", "TypeScript", "three.js", "GSAP", "Neon Postgres", "Drizzle", "Better Auth", "Claude API"],
    github: "https://github.com/lucashel-design/breakpoint",
    live: "https://breakpoint-lucas.vercel.app",
    cover: {
      src: "/projects/breakpoint/scan.webp",
      width: 1440,
      height: 617,
      alt: {
        en: "An analysis in progress: each box of the cube is a file of the project, colored by the worst problem found",
        es: "Un análisis en curso: cada caja del cubo es un archivo del proyecto, con el color del problema más grave encontrado",
        pt: "Uma análise em andamento: cada caixa do cubo é um arquivo do projeto, com a cor do problema mais grave encontrado",
      },
    },
    gallery: [
      {
        src: "/projects/breakpoint/station.webp",
        width: 1470,
        height: 721,
        alt: {
          en: "The 3D station is the menu: four modules around a glowing central eye",
          es: "La estación 3D es el menú: cuatro módulos alrededor de un ojo central luminoso",
          pt: "A estação 3D é o menu: quatro módulos ao redor de um olho central luminoso",
        },
      },
      {
        src: "/projects/breakpoint/landing.webp",
        width: 1440,
        height: 900,
        alt: {
          en: "The landing: a cube of code modules under a beam of light",
          es: "La landing: un cubo de módulos de código bajo un haz de luz",
          pt: "A landing: um cubo de módulos de código sob um feixe de luz",
        },
      },
      {
        src: "/projects/breakpoint/report.webp",
        width: 1470,
        height: 831,
        alt: {
          en: "A report: problems by severity, the six checked categories and the comparison with the previous run",
          es: "Un informe: problemas por gravedad, las seis categorías revisadas y la comparación con el análisis anterior",
          pt: "Um relatório: problemas por gravidade, as seis categorias verificadas e a comparação com a análise anterior",
        },
      },
      {
        src: "/projects/breakpoint/report-detail.webp",
        width: 1470,
        height: 831,
        alt: {
          en: "A vulnerability in detail: code, why it is unsafe, how it is attacked and how to fix it",
          es: "Una vulnerabilidad en detalle: código, por qué es insegura, cómo se ataca y cómo corregirla",
          pt: "Uma vulnerabilidade em detalhe: código, por que é insegura, como é atacada e como corrigir",
        },
      },
    ],
    summary: {
      en: "An AI inspection station for JS/TS and Python projects: it finds the bugs, build errors, fragile integrations, exposed secrets and security holes that can break them, inside a cinematic 3D interface.",
      es: "Una estación de inspección con IA para proyectos JS/TS y Python: encuentra los bugs, errores de build, integraciones frágiles, secretos expuestos y agujeros de seguridad que pueden romperlos, dentro de una interfaz 3D cinematográfica.",
      pt: "Uma estação de inspeção com IA para projetos JS/TS e Python: encontra os bugs, erros de build, integrações frágeis, segredos expostos e falhas de segurança que podem quebrá-los, dentro de uma interface 3D cinematográfica.",
    },
    problem: {
      en: "Before shipping, a developer wants to know what can break the project and how someone could attack it — without handing their code or secrets to a third party, and with a report they can trust from one run to the next.",
      es: "Antes de publicar, un desarrollador quiere saber qué puede romper el proyecto y cómo podrían atacarlo, sin entregar su código ni sus secretos a terceros y con un informe en el que pueda confiar de un análisis al siguiente.",
      pt: "Antes de publicar, um desenvolvedor quer saber o que pode quebrar o projeto e como alguém poderia atacá-lo, sem entregar o código nem os segredos a terceiros e com um relatório em que possa confiar de uma análise para a outra.",
    },
    decisions: [
      {
        title: { en: "Secrets never leave the browser", es: "Los secretos nunca salen del navegador", pt: "Os segredos nunca saem do navegador" },
        text: {
          en: "The project is unzipped, filtered and masked in a Web Worker before upload; the server masks again and stores only short, AES-256-GCM encrypted snippets — never the project.",
          es: "El proyecto se descomprime, filtra y enmascara en un Web Worker antes de subirse; el servidor vuelve a enmascarar y guarda solo fragmentos cortos cifrados con AES-256-GCM, nunca el proyecto.",
          pt: "O projeto é descompactado, filtrado e mascarado em um Web Worker antes do upload; o servidor mascara de novo e guarda só trechos curtos criptografados com AES-256-GCM, nunca o projeto.",
        },
      },
      {
        title: { en: "Six categories and an attacker's view", es: "Seis categorías y la visión del atacante", pt: "Seis categorias e a visão do atacante" },
        text: {
          en: "Every run checks bugs, dependencies, secrets, integrations, syntax & build and vulnerabilities. For security, the model traces untrusted input from each entry point and describes how an attack would work — in words, never as a ready-made exploit.",
          es: "Cada análisis revisa bugs, dependencias, secretos, integraciones, sintaxis y build, y vulnerabilidades. En seguridad, el modelo sigue cada dato no confiable desde la entrada y describe cómo sería el ataque, en palabras, nunca como un exploit listo.",
          pt: "Cada análise verifica bugs, dependências, segredos, integrações, sintaxe e build, e vulnerabilidades. Em segurança, o modelo segue cada dado não confiável desde a entrada e descreve como seria o ataque, em palavras, nunca como um exploit pronto.",
        },
      },
      {
        title: { en: "An honest comparison", es: "Una comparación honesta", pt: "Uma comparação honesta" },
        text: {
          en: "AI output varies between runs, so a problem only counts as fixed or new when its file's SHA-256 fingerprint changed; the model's own variation is shown apart. A failed run never looks clean.",
          es: "La salida de la IA varía entre análisis, así que un problema solo cuenta como corregido o nuevo cuando cambió la huella SHA-256 de su archivo; la variación del propio modelo se muestra aparte. Un análisis fallido nunca parece limpio.",
          pt: "A saída da IA varia entre análises, então um problema só conta como corrigido ou novo quando a impressão digital SHA-256 do arquivo mudou; a variação do próprio modelo aparece à parte. Uma análise que falhou nunca parece limpa.",
        },
      },
      {
        title: { en: "Cinematic 3D that stays fast", es: "3D cinematográfico que sigue siendo rápido", pt: "3D cinematográfico que continua rápido" },
        text: {
          en: "A three.js station is the menu and a GSAP scroll story is the landing, with instancing and bloom. Phones and machines without a GPU get pre-rendered images instead: Lighthouse 100 on desktop.",
          es: "Una estación en three.js es el menú y una historia con scroll en GSAP es la landing, con instancing y bloom. Los móviles y equipos sin GPU reciben imágenes pre-renderizadas: Lighthouse 100 en escritorio.",
          pt: "Uma estação em three.js é o menu e uma história com scroll em GSAP é a landing, com instancing e bloom. Celulares e máquinas sem GPU recebem imagens pré-renderizadas: Lighthouse 100 no desktop.",
        },
      },
      {
        title: { en: "Decisions on record", es: "Decisiones documentadas", pt: "Decisões documentadas" },
        text: {
          en: "19 Architecture Decision Records explain every choice — options, trade-offs and what production taught me — alongside 94 tests, rate limits stored in Postgres and strict security headers.",
          es: "19 Architecture Decision Records explican cada elección (opciones, compromisos y lo que me enseñó producción), junto con 94 tests, límites de peticiones guardados en Postgres y cabeceras de seguridad estrictas.",
          pt: "19 Architecture Decision Records explicam cada escolha (opções, trade-offs e o que a produção me ensinou), junto com 94 testes, limites de requisições guardados no Postgres e cabeçalhos de segurança rígidos.",
        },
      },
    ],
  },
  {
    slug: "spendc",
    title: "SpendC",
    year: 2026,
    stack: ["React", "TypeScript", "Vite", "SCSS Modules", "Vercel Functions", "GitHub Actions", "Vitest"],
    github: "https://github.com/lucashel-design/SpendC",
    live: "https://spendc-demo.vercel.app",
    cover: {
      src: "/projects/spendc/dashboard.webp",
      width: 1480,
      height: 1110,
      alt: {
        en: "The dashboard: income, expenses and balance of the month, and a health bar for fixed and variable expenses compared with the yearly average",
        es: "El panel: ingresos, gastos y balance del mes, y una barra de salud para los gastos fijos y variables comparados con la media anual",
        pt: "O painel: receitas, despesas e saldo do mês, e uma barra de saúde para as despesas fixas e variáveis comparadas com a média anual",
      },
    },
    summary: {
      en: "A personal finance dashboard fed by my real bank account through open banking: monthly totals and health bars that compare each spending group with its yearly average.",
      es: "Un panel de finanzas personales alimentado por mi cuenta bancaria real mediante open banking: totales del mes y barras de salud que comparan cada grupo de gastos con su media anual.",
      pt: "Um painel de finanças pessoais alimentado pela minha conta bancária real via open banking: totais do mês e barras de saúde que comparam cada grupo de gastos com a sua média anual.",
    },
    problem: {
      en: "Bank apps show a long list of movements, but not whether this month is going better or worse than usual. I wanted that answer at a glance, updated automatically, without typing or importing anything.",
      es: "Las apps de los bancos muestran una larga lista de movimientos, pero no si este mes va mejor o peor de lo habitual. Quería esa respuesta de un vistazo, actualizada sola, sin escribir ni importar nada.",
      pt: "Os apps dos bancos mostram uma longa lista de movimentações, mas não se este mês está indo melhor ou pior do que o normal. Eu queria essa resposta num relance, atualizada sozinha, sem digitar nem importar nada.",
    },
    decisions: [
      {
        title: { en: "Open banking on a schedule", es: "Open banking programado", pt: "Open banking agendado" },
        text: {
          en: "A GitHub Action fetches new transactions through the Enable Banking API (PSD2), categorises them with keyword rules and commits them as JSON: no database needed, and always within the bank limit of 4 unattended requests per day.",
          es: "Una GitHub Action obtiene las nuevas transacciones mediante la API de Enable Banking (PSD2), las categoriza con reglas de palabras clave y las guarda como JSON: sin base de datos y siempre dentro del límite del banco de 4 peticiones automáticas al día.",
          pt: "Uma GitHub Action busca as novas transações pela API da Enable Banking (PSD2), categoriza com regras de palavras-chave e salva como JSON: sem banco de dados e sempre dentro do limite do banco de 4 requisições automáticas por dia.",
        },
      },
      {
        title: { en: "The token never reaches the browser", es: "El token nunca llega al navegador", pt: "O token nunca chega ao navegador" },
        text: {
          en: "The data lives in a private repository. Vercel serverless functions read it with a fine-grained, read-only GitHub token, and the React app only talks to those functions.",
          es: "Los datos viven en un repositorio privado. Unas funciones serverless de Vercel los leen con un token de GitHub de solo lectura y permisos mínimos, y la app de React solo habla con esas funciones.",
          pt: "Os dados ficam em um repositório privado. Funções serverless da Vercel leem esses dados com um token do GitHub somente leitura e com permissões mínimas, e o app React só conversa com essas funções.",
        },
      },
      {
        title: { en: "A public demo without real data", es: "Una demo pública sin datos reales", pt: "Uma demo pública sem dados reais" },
        text: {
          en: "A second Vercel project sets DEMO_MODE: it generates fake transactions from today's date and has no token configured, so the real deployment stays private.",
          es: "Un segundo proyecto de Vercel activa DEMO_MODE: genera transacciones falsas a partir de la fecha de hoy y no tiene ningún token configurado, así el despliegue real sigue siendo privado.",
          pt: "Um segundo projeto na Vercel ativa o DEMO_MODE: gera transações falsas a partir da data de hoje e não tem nenhum token configurado, então o deploy real continua privado.",
        },
      },
      {
        title: { en: "Tests that caught a real bug", es: "Tests que encontraron un bug real", pt: "Testes que acharam um bug real" },
        text: {
          en: "Vitest unit tests for the calculations showed a month with no spending returning -0 instead of 0. CI runs lint, tests and build on every pull request.",
          es: "Los tests unitarios de Vitest de los cálculos mostraron que un mes sin gastos devolvía -0 en lugar de 0. La CI ejecuta lint, tests y build en cada pull request.",
          pt: "Os testes unitários em Vitest dos cálculos mostraram que um mês sem gastos devolvia -0 em vez de 0. A CI roda lint, testes e build em cada pull request.",
        },
      },
    ],
  },
  {
    slug: "finance-tracker",
    title: "Finance Tracker",
    year: 2026,
    stack: ["React", "TypeScript", "Supabase", "Vite", "PWA"],
    github: "https://github.com/lucashel-design/finance-tracker",
    summary: {
      en: "A personal finance app with sync across devices, smart spreadsheet import and private, on-device insights.",
      es: "Una app de finanzas personales con sincronización entre dispositivos, importación inteligente de hojas de cálculo e insights privados en el propio dispositivo.",
      pt: "Um app de finanças pessoais com sincronização entre dispositivos, importação inteligente de planilhas e insights privados no próprio dispositivo.",
    },
    problem: {
      en: "Keeping track of daily spending means importing bank exports, categorising hundreds of movements and understanding where the money goes — without handing personal financial data to third parties.",
      es: "Controlar los gastos diarios implica importar extractos del banco, categorizar cientos de movimientos y entender a dónde va el dinero, sin entregar datos financieros personales a terceros.",
      pt: "Controlar os gastos do dia a dia significa importar extratos do banco, categorizar centenas de movimentações e entender para onde vai o dinheiro, sem entregar dados financeiros pessoais a terceiros.",
    },
    decisions: [
      {
        title: { en: "Supabase with Row Level Security", es: "Supabase con Row Level Security", pt: "Supabase com Row Level Security" },
        text: {
          en: "Authentication and sync between devices, with database rules so every user can only read and write their own transactions.",
          es: "Autenticación y sincronización entre dispositivos, con reglas en la base de datos para que cada usuario solo pueda leer y escribir sus propias transacciones.",
          pt: "Autenticação e sincronização entre dispositivos, com regras no banco de dados para que cada usuário só possa ler e escrever as próprias transações.",
        },
      },
      {
        title: { en: "Insights computed in the browser", es: "Insights calculados en el navegador", pt: "Insights calculados no navegador" },
        text: {
          en: "Monthly comparisons, anomalies and repeated purchases are deterministic and run locally: no transaction is sent to an AI provider.",
          es: "Las comparaciones mensuales, anomalías y compras repetidas son deterministas y se ejecutan en local: ninguna transacción se envía a un proveedor de IA.",
          pt: "Comparações mensais, anomalias e compras repetidas são determinísticas e rodam localmente: nenhuma transação é enviada a um provedor de IA.",
        },
      },
      {
        title: { en: "An import that learns", es: "Una importación que aprende", pt: "Uma importação que aprende" },
        text: {
          en: "Large Excel/CSV files are imported in batches with a preview of recognised, pending, invalid and duplicate rows. Corrections are saved as per-user merchant rules.",
          es: "Los archivos Excel/CSV grandes se importan por lotes con una vista previa de filas reconocidas, pendientes, inválidas y duplicadas. Las correcciones se guardan como reglas de comercios por usuario.",
          pt: "Arquivos Excel/CSV grandes são importados em lotes, com uma prévia das linhas reconhecidas, pendentes, inválidas e duplicadas. As correções viram regras de estabelecimentos por usuário.",
        },
      },
      {
        title: { en: "Installable PWA", es: "PWA instalable", pt: "PWA instalável" },
        text: {
          en: "Bottom navigation for one-handed use, a cached interface and an offline queue that syncs new entries when the connection returns.",
          es: "Navegación inferior para usar con una mano, interfaz en caché y una cola offline que sincroniza los nuevos movimientos al volver la conexión.",
          pt: "Navegação inferior para usar com uma mão, interface em cache e uma fila offline que sincroniza os novos lançamentos quando a conexão volta.",
        },
      },
    ],
  },
  {
    slug: "lucca-fuerte-cocina",
    title: "Lucca.Fuerte Cocina",
    year: 2026,
    stack: ["Next.js", "React", "TypeScript"],
    github: "https://github.com/lucashel-design/lucca-fuerte-cocina",
    summary: {
      en: "A “today I’m cooking X” MVP: a chef-style coach turns a craving into a recipe and guides you step by step, with timers.",
      es: "Un MVP de “hoy cocino X”: un coach tipo chef convierte un antojo en receta y te guía paso a paso, con temporizadores.",
      pt: "Um MVP de “hoje eu cozinho X”: um coach estilo chef transforma uma vontade em receita e te guia passo a passo, com timers.",
    },
    problem: {
      en: "A recipe is hard to follow while you are actually cooking. The app keeps one step on screen at a time, with a timer whenever the step needs one.",
      es: "Una receta es difícil de seguir mientras estás cocinando. La app muestra un paso cada vez, con temporizador cuando el paso lo necesita.",
      pt: "Uma receita é difícil de seguir enquanto você está cozinhando. O app mostra um passo por vez, com timer sempre que o passo precisa.",
    },
    decisions: [
      {
        title: { en: "Recipe as structured JSON", es: "Receta en JSON estructurado", pt: "Receita em JSON estruturado" },
        text: {
          en: "The recipe is generated as JSON, so the interface can render ingredients, steps and timers instead of a block of text.",
          es: "La receta se genera en JSON, para que la interfaz pueda mostrar ingredientes, pasos y temporizadores en lugar de un bloque de texto.",
          pt: "A receita é gerada em JSON, para que a interface mostre ingredientes, passos e timers em vez de um bloco de texto.",
        },
      },
      {
        title: { en: "Step-by-step cooking mode", es: "Modo cocina paso a paso", pt: "Modo cozinha passo a passo" },
        text: {
          en: "One step at a time with a built-in timer, designed to be used with busy hands.",
          es: "Un paso cada vez con temporizador integrado, pensado para usarse con las manos ocupadas.",
          pt: "Um passo por vez com timer integrado, pensado para usar com as mãos ocupadas.",
        },
      },
    ],
  },
  {
    slug: "project-planner-ai",
    title: "Project Planner AI",
    year: 2026,
    stack: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    github: "https://github.com/lucashel-design/project-planner-ai",
    summary: {
      en: "Turns a simple idea into a structured project through a guided briefing, tasks and progress tracking.",
      es: "Convierte una idea sencilla en un proyecto estructurado mediante un briefing guiado, tareas y seguimiento del progreso.",
      pt: "Transforma uma ideia simples em um projeto estruturado com um briefing guiado, tarefas e acompanhamento do progresso.",
    },
    problem: {
      en: "Starting a project from an empty structure is hard. The app starts from the idea and asks the right questions to turn it into a clear plan.",
      es: "Empezar un proyecto desde una estructura vacía es difícil. La app parte de la idea y hace las preguntas adecuadas para convertirla en un plan claro.",
      pt: "Começar um projeto a partir de uma estrutura vazia é difícil. O app parte da ideia e faz as perguntas certas para transformá-la em um plano claro.",
    },
    decisions: [
      {
        title: { en: "No framework, on purpose", es: "Sin framework, a propósito", pt: "Sem framework, de propósito" },
        text: {
          en: "Built with vanilla JavaScript to practise state management, DOM updates and code organisation from first principles.",
          es: "Hecho con JavaScript puro para practicar gestión de estado, actualizaciones del DOM y organización del código desde la base.",
          pt: "Feito com JavaScript puro para praticar gerenciamento de estado, atualizações do DOM e organização do código desde a base.",
        },
      },
      {
        title: { en: "Persistence with LocalStorage", es: "Persistencia con LocalStorage", pt: "Persistência com LocalStorage" },
        text: {
          en: "Projects and their history are saved in the browser, so users can close the tab and resume their work later.",
          es: "Los proyectos y su historial se guardan en el navegador, así el usuario puede cerrar la pestaña y retomar su trabajo después.",
          pt: "Os projetos e o histórico ficam salvos no navegador, então o usuário pode fechar a aba e retomar o trabalho depois.",
        },
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

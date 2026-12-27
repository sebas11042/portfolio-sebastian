export const profileMeta = {
  fullName: "Sebastián Gómez Arrieta",
  shortName: "Sebastián Gómez",
  handle: "sebas11042",
  avatarUrl: "https://avatars.githubusercontent.com/u/109691814?v=4",
  email: "sebastianga48@gmail.com",
  github: "https://github.com/sebas11042",
  linkedin: "https://www.linkedin.com/in/sebastian-gomez-arrieta-184bb3245",
  telegram: "https://t.me/sebas11G",
  x: "https://x.com/tan11042",
  cvPath: {
    es: "/CV_Sebastian_Gomez_Arrieta_ES.pdf",
    en: "/CV_Sebastian_Gomez_Arrieta_EN.pdf",
  },
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"

export const stackPods = [
  {
    id: "frontend",
    title: { es: "Frontend & UI", en: "Frontend & UI" },
    summary: {
      es: "Interfaces reactivas, i18n, prototipado en Figma y experiencia fluida.",
      en: "Reactive interfaces, i18n, Figma prototyping, and fluid UX.",
    },
    items: [
      { name: "Angular", icon: `${DEVICON}/angular/angular-original.svg` },
      { name: "TypeScript", icon: `${DEVICON}/typescript/typescript-original.svg` },
      { name: "React", icon: `${DEVICON}/react/react-original.svg` },
      { name: "Vue", icon: `${DEVICON}/vuejs/vuejs-original.svg` },
      { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "Tailwind", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { name: "HTML5 & CSS3", icon: `${DEVICON}/html5/html5-original.svg` },
      { name: "Figma", icon: `${DEVICON}/figma/figma-original.svg` },
    ],
  },
  {
    id: "backend",
    title: { es: "Backend & Datos", en: "Backend & Data" },
    summary: {
      es: "APIs REST seguras, arquitectura MVC, concurrencia, SMTP y SQL.",
      en: "Secure REST APIs, MVC architecture, concurrency, SMTP, and SQL.",
    },
    items: [
      { name: "Java", icon: `${DEVICON}/java/java-original.svg` },
      { name: "Spring Boot", icon: `${DEVICON}/spring/spring-original.svg` },
      { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: "Express", icon: `${DEVICON}/express/express-original.svg`, invert: true },
      { name: "Laravel", icon: `${DEVICON}/laravel/laravel-original.svg` },
      { name: "SQL Server", icon: `${DEVICON}/microsoftsqlserver/microsoftsqlserver-original.svg` },
      { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
    ],
  },
  {
    id: "cloud",
    title: { es: "Cloud, DevOps & Web3", en: "Cloud, DevOps & Web3" },
    summary: {
      es: "Fundamentos AWS AI, contenedores Docker, CI/CD y ecosistemas Stellar/Starknet.",
      en: "AWS AI fundamentals, Docker containers, CI/CD, and Stellar/Starknet ecosystems.",
    },
    items: [
      { name: "AWS AI", icon: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg` },
      { name: "Docker", icon: `${DEVICON}/docker/docker-original.svg` },
      { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, invert: true },
      { name: "Linux", icon: `${DEVICON}/linux/linux-original.svg` },
      { name: "Postman", icon: `${DEVICON}/postman/postman-original.svg` },
      { name: "Rust", icon: `${DEVICON}/rust/rust-original.svg`, invert: true },
      { name: "GraphQL", icon: `${DEVICON}/graphql/graphql-plain.svg` },
    ],
  },
]

export const content = {
  es: {
    nav: {
      links: [
        { id: "work", label: "Proyectos" },
        { id: "opensource", label: "Open Source" },
        { id: "stack", label: "Stack" },
        { id: "experience", label: "Trayectoria" },
      ],
      cv: "CV",
    },
    hero: {
      availability: "Disponible · Costa Rica / Remoto",
      tagline: "Full-Stack Developer · Building End to End.",
      summary:
        "Egresado de Informática Empresarial (UCR) con experiencia profesional en SOLTESA (Angular, TypeScript, Node.js), sistemas en Java/Spring Boot y Laravel, certificación AWS AI y +45 PRs fusionados en Open Source.",
      ctaWork: "Ver proyectos",
      ctaCv: "Descargar CV",
      stats: [
        { value: "2,157", label: "Contribuciones / año" },
        { value: "45+", label: "PRs Open Source" },
        { value: "38", label: "Repositorios" },
        { value: "AIF-C01", label: "AWS AI Certified" },
      ],
    },
    projects: {
      eyebrow: "PROYECTOS",
      title: "Trabajo seleccionado",
      subtitle:
        "Aplicaciones full-stack, sistemas de operación real y productos Web3 desarrollados de extremo a extremo.",
      detailsBtn: "Detalles",
      codeBtn: "Código",
      modal: {
        role: "Rol",
        highlights: "Lo más destacado",
        openRepo: "Ver repositorio en GitHub",
      },
      items: [
        {
          id: "cineflix",
          featured: true,
          title: "CineFlix",
          tagline:
            "Plataforma de cine rediseñada con cartelera interactiva, filtros por género y formato, favoritos, flujo de reserva en 3 pasos y control transaccional de concurrencia de asientos.",
          role: "Backend & Full-Stack Lead",
          image: "/images/projects/cineflix.jpg",
          github: "https://github.com/sebas11042/CineFlix",
          tech: ["Java", "Spring Boot", "SQL Server", "T-SQL", "iText"],
          highlights: [
            "Cartelera oscura con búsqueda en vivo, filtros por género/formato, favoritos y gestión de boletos.",
            "Control transaccional de concurrencia en reserva de asientos en 3 pasos sin dobles reservas.",
            "Procedimientos almacenados en SQL Server y generación automática de comprobantes PDF con iText.",
          ],
        },
        {
          id: "kukula-pos",
          featured: true,
          title: "Kukula POS",
          tagline:
            "Sistema POS empresarial multi-sucursal para operación real en colones (CRC), con lector SKU/código de barras, cierre de caja, atajos de teclado (F2/F4/F8), roles y auditoría.",
          role: "Backend & REST APIs",
          image: "/images/projects/kukula-pos.jpg",
          github: "https://github.com/JafethAriasH/Sistema-Kukula",
          tech: ["PHP", "Laravel", "MySQL", "REST APIs", "Postman"],
          highlights: [
            "Interfaz POS oscura con búsqueda instantánea por SKU/código de barras, modo caja y atajos de teclado.",
            "Módulos completos de facturación, cierre de caja, inventario, proveedores, sucursales y auditoría.",
            "APIs REST en Laravel + MySQL bajo arquitectura MVC validadas con colecciones de Postman.",
          ],
        },
        {
          id: "citizen-of-arcanis",
          featured: false,
          title: "Citizen of Arcanis",
          tagline:
            "Videojuego MMORPG Web3 on-chain con economía digital y marketplace. Cofundador y participante en hackathon internacional en Tailandia.",
          role: "Cofundador & Developer",
          image: "/images/projects/citizen-of-arcanis.jpg",
          github: "https://github.com/SunsetLabs-Game/COA-FrontEnd",
          tech: ["Web3", "Cairo", "TypeScript"],
          highlights: [
            "Cofundador del proyecto y representante en hackathon internacional en Tailandia.",
            "Implementación de inventario interactivo, NPCs y economía digital on-chain (PRs #39, #42, #43).",
          ],
        },
        {
          id: "zybus",
          featured: false,
          title: "ZyBus",
          tagline:
            "Sistema de transporte público inteligente en Vue y TypeScript donde lideré el equipo, la documentación técnica y el flujo Git colaborativo.",
          role: "Líder Técnico & Frontend",
          image: "/images/projects/zybus.jpg",
          github: "https://github.com/FallasDev/Zybus-Frontend",
          tech: ["Vue.js", "TypeScript", "Git"],
          highlights: [
            "Liderazgo técnico del equipo, coordinación de entregas, ramas y resolución de merges en Git.",
            "Desarrollo de módulos frontend reactivos en Vue.js y TypeScript.",
          ],
        },
        {
          id: "gameverse",
          featured: false,
          title: "GameVerse",
          tagline:
            "Plataforma web tipo Steam para compra y alquiler de videojuegos con carrito, wishlist, roles de usuario/admin y autenticación JWT.",
          role: "Full-Stack Developer",
          image: "/images/projects/gameverse.jpg",
          github: "https://github.com/sebas11042/GameVerse",
          tech: ["Spring Boot", "JWT", "MySQL"],
          highlights: [
            "Autenticación stateless con JWT y separación estricta de roles usuario/administrador.",
            "Carrito de compras, lista de deseos y flujo diferenciado de compra y alquiler.",
          ],
        },
        {
          id: "krovva",
          featured: false,
          isMobile: true,
          title: "Krovva",
          tagline:
            "MVP móvil fitness construido en hackathon virtual de Worldcoin, integrando onboarding interactivo e identidad digital conceptual.",
          role: "Mobile UI & Product",
          image: "/images/projects/krovva.jpg",
          github: "https://github.com/Krovva/krovva-mvp",
          tech: ["Worldcoin", "Web3", "MVP"],
          highlights: [
            "Pantallas móviles de onboarding con barra de progreso y perfilamiento (PRs #20, #24).",
            "Integración conceptual de Proof of Personhood con el ecosistema Worldcoin.",
          ],
        },
      ],
    },
    opensource: {
      eyebrow: "OPEN SOURCE",
      title: "Actividad verificada en GitHub",
      subtitle:
        "Contribuciones reales en GrantFox, OnlyDust y ecosistemas Stellar/Starknet: seguridad de APIs, resiliencia backend, pruebas CI y frontend.",
      heatmapLabel: "Últimas 26 semanas · github.com/sebas11042",
      contributionsWord: "contribuciones",
      filters: {
        all: "Todos",
        backend: "Backend",
        security: "Seguridad",
        web3: "Web3",
        frontend: "Frontend",
      },
      cta: "Ver los 45+ PRs en GitHub",
    },
    stack: {
      eyebrow: "STACK",
      title: "Tecnologías",
      subtitle:
        "Herramientas con las que diseño, construyo, pruebo y despliego productos de principio a fin.",
    },
    experience: {
      eyebrow: "TRAYECTORIA",
      title: "Experiencia y credenciales",
      subtitle:
        "Práctica empresarial en producción, mantenimiento Open Source internacional, grado UCR y certificación AWS.",
      roles: [
        {
          period: "2026 · 6 meses",
          company: "SOLTESA Soluciones Tecnológicas",
          role: "Pasante de Desarrollo Full-Stack",
          bullets: [
            "Interfaces productivas en SmartServize con Angular, TypeScript, i18n, persistencia de preferencias y prototipos en Figma.",
            "API REST de alertas con Node.js, Express y SMTP, más pruebas funcionales end-to-end en flujos de pago.",
          ],
          tags: ["Angular", "TypeScript", "Node.js", "SMTP"],
        },
        {
          period: "2026",
          company: "GrantFox · Ecosistema Stellar",
          role: "Colaborador Open Source",
          bullets: [
            "Control de acceso en endpoints administrativos sensibles y manejo idempotente de webhooks duplicados.",
            "Failover RPC, corrección de cursores de indexación, arneses de prueba CI y dashboards GraphQL.",
          ],
          tags: ["TypeScript", "Stellar", "Security", "CI/CD"],
        },
        {
          period: "2024 – 2025 · 1 año",
          company: "OnlyDust",
          role: "Colaborador y Mantenedor Open Source",
          bullets: [
            "Más de 45 PRs fusionados en 38 repositorios de 36 organizaciones mediante code reviews y Git/GitHub.",
            "Parches de seguridad (anti-Open Redirect, pruebas de exposición de API keys) y manejo de errores backend.",
          ],
          tags: ["GitHub", "Cairo", "TypeScript", "Code Review"],
        },
      ],
      badges: [
        {
          k: "AWS",
          title: "AWS Certified AI Practitioner (AIF-C01)",
          sub: "Amazon Web Services · IA Generativa, ML y Cloud",
        },
        {
          k: "UCR",
          title: "Bachillerato en Informática Empresarial",
          sub: "Universidad de Costa Rica · Plan concluido 2026",
        },
        {
          k: "GLOBAL",
          title: "Hackathon Internacional en Tailandia",
          sub: "Cofundador de Citizen of Arcanis · Worldcoin Hackathon",
        },
      ],
    },
    contact: {
      title: "¿Construimos algo juntos?",
      subtitle:
        "Disponible para posiciones Full-Stack o Backend Junior en Costa Rica o modalidad remota.",
      copy: "Copiar correo",
      copied: "¡Copiado!",
      cv: "Descargar CV",
      top: "Arriba",
    },
  },

  en: {
    nav: {
      links: [
        { id: "work", label: "Work" },
        { id: "opensource", label: "Open Source" },
        { id: "stack", label: "Stack" },
        { id: "experience", label: "Experience" },
      ],
      cv: "Resume",
    },
    hero: {
      availability: "Available · Costa Rica / Remote",
      tagline: "Full-Stack Developer · Building End to End.",
      summary:
        "Business Informatics graduate (UCR) with enterprise internship experience at SOLTESA (Angular, TypeScript, Node.js), production Java/Spring Boot & Laravel systems, AWS AI certification, and 45+ merged Open Source PRs.",
      ctaWork: "View work",
      ctaCv: "Download CV",
      stats: [
        { value: "2,157", label: "Contributions / yr" },
        { value: "45+", label: "Merged OSS PRs" },
        { value: "38", label: "Repositories" },
        { value: "AIF-C01", label: "AWS AI Certified" },
      ],
    },
    projects: {
      eyebrow: "SELECTED WORK",
      title: "Featured projects",
      subtitle:
        "Full-stack applications, production business systems, and hackathon Web3 builds engineered end to end.",
      detailsBtn: "Details",
      codeBtn: "Code",
      modal: {
        role: "Role",
        highlights: "Highlights",
        openRepo: "Open repository on GitHub",
      },
      items: [
        {
          id: "cineflix",
          featured: true,
          title: "CineFlix",
          tagline:
            "Redesigned cinema platform featuring a live movie billboard, genre/format filters, favorites, 3-step checkout, and transactional seat concurrency locking.",
          role: "Backend & Full-Stack Lead",
          image: "/images/projects/cineflix.jpg",
          github: "https://github.com/sebas11042/CineFlix",
          tech: ["Java", "Spring Boot", "SQL Server", "T-SQL", "iText"],
          highlights: [
            "Dark cinema UI with live search, genre/format filters, favorites, and My Tickets management.",
            "3-step seat reservation with transactional concurrency locking preventing double-bookings.",
            "SQL Server stored procedures and automated iText PDF ticket generation.",
          ],
        },
        {
          id: "kukula-pos",
          featured: true,
          title: "Kukula POS",
          tagline:
            "Multi-branch retail POS built for real CRC operations featuring SKU/barcode scanning, cash closing, keyboard shortcuts (F2/F4/F8), role management, and auditing.",
          role: "Backend & REST APIs",
          image: "/images/projects/kukula-pos.jpg",
          github: "https://github.com/JafethAriasH/Sistema-Kukula",
          tech: ["PHP", "Laravel", "MySQL", "REST APIs", "Postman"],
          highlights: [
            "Dark POS dashboard with instant SKU/barcode search, cashier mode, and keyboard shortcuts.",
            "Complete modules for invoicing, cash closing, inventory, suppliers, branches, and audit logs.",
            "Postman-verified Laravel + MySQL REST APIs structured under clean MVC architecture.",
          ],
        },
        {
          id: "citizen-of-arcanis",
          featured: false,
          title: "Citizen of Arcanis",
          tagline:
            "On-chain Web3 MMORPG with digital economy and unique item marketplace. Co-founder and international hackathon builder in Thailand.",
          role: "Co-Founder & Developer",
          image: "/images/projects/citizen-of-arcanis.jpg",
          github: "https://github.com/SunsetLabs-Game/COA-FrontEnd",
          tech: ["Web3", "Cairo", "TypeScript"],
          highlights: [
            "Co-founder and international hackathon participant in Thailand.",
            "Built interactive inventory, NPC flows, and on-chain game economy features (PRs #39, #42, #43).",
          ],
        },
        {
          id: "zybus",
          featured: false,
          title: "ZyBus",
          tagline:
            "Smart public transit web platform in Vue and TypeScript where I led team coordination, technical documentation, and Git workflows.",
          role: "Tech Lead & Frontend",
          image: "/images/projects/zybus.jpg",
          github: "https://github.com/FallasDev/Zybus-Frontend",
          tech: ["Vue.js", "TypeScript", "Git"],
          highlights: [
            "Technical team lead managing sprints, Git branching, merges, and system documentation.",
            "Developed reactive frontend modules using Vue.js and TypeScript.",
          ],
        },
        {
          id: "gameverse",
          featured: false,
          title: "GameVerse",
          tagline:
            "Steam-inspired storefront for buying and renting video games with shopping cart, wishlist, user/admin roles, and stateless JWT auth.",
          role: "Full-Stack Developer",
          image: "/images/projects/gameverse.jpg",
          github: "https://github.com/sebas11042/GameVerse",
          tech: ["Spring Boot", "JWT", "MySQL"],
          highlights: [
            "Stateless JWT authentication with strict user and admin role separation.",
            "Shopping cart, wishlist, and dual purchase/rental checkout workflows.",
          ],
        },
        {
          id: "krovva",
          featured: false,
          isMobile: true,
          title: "Krovva",
          tagline:
            "Mobile fitness MVP built during a Worldcoin virtual hackathon combining guided onboarding with conceptual digital identity.",
          role: "Mobile UI & Product",
          image: "/images/projects/krovva.jpg",
          github: "https://github.com/Krovva/krovva-mvp",
          tech: ["Worldcoin", "Web3", "MVP"],
          highlights: [
            "Mobile onboarding screens with interactive progress tracking and profile setup (PRs #20, #24).",
            "Conceptual Worldcoin Proof of Personhood ecosystem integration.",
          ],
        },
      ],
    },
    opensource: {
      eyebrow: "OPEN SOURCE",
      title: "GitHub-verified activity",
      subtitle:
        "Audited contributions across GrantFox, OnlyDust, and Stellar/Starknet ecosystems: API security, resilient backends, CI harnesses, and frontend UI.",
      heatmapLabel: "Last 26 weeks · github.com/sebas11042",
      contributionsWord: "contributions",
      filters: {
        all: "All",
        backend: "Backend",
        security: "Security",
        web3: "Web3",
        frontend: "Frontend",
      },
      cta: "View all 45+ PRs on GitHub",
    },
    stack: {
      eyebrow: "STACK",
      title: "Technologies",
      subtitle:
        "Tools I use to design, build, test, and ship production software end to end.",
    },
    experience: {
      eyebrow: "TRAJECTORY",
      title: "Experience & credentials",
      subtitle:
        "Enterprise internship delivery, international Open Source maintenance, UCR degree, and AWS certification.",
      roles: [
        {
          period: "2026 · 6 mos",
          company: "SOLTESA Soluciones Tecnológicas",
          role: "Full-Stack Development Intern",
          bullets: [
            "Built and maintained SmartServize interfaces in Angular & TypeScript with i18n, preference persistence, and Figma prototypes.",
            "Engineered a Node.js/Express alerts REST API with SMTP email notifications and ran functional QA across payment flows.",
          ],
          tags: ["Angular", "TypeScript", "Node.js", "SMTP"],
        },
        {
          period: "2026",
          company: "GrantFox · Stellar Ecosystem",
          role: "Open Source Contributor",
          bullets: [
            "Implemented access control on sensitive administrative endpoints and collaborated on idempotent duplicate webhook handling.",
            "Delivered RPC failover balancing, indexer cursor fixes, CI test harnesses, and Hasura GraphQL dashboards.",
          ],
          tags: ["TypeScript", "Stellar", "Security", "CI/CD"],
        },
        {
          period: "2024 – 2025 · 1 yr",
          company: "OnlyDust",
          role: "Open Source Contributor & Maintainer",
          bullets: [
            "Shipped 45+ merged PRs across 38 repositories and 36 organizations via code reviews and Git/GitHub workflows.",
            "Delivered web security patches (Open Redirect validation, API key exposure regression tests) and backend error handling.",
          ],
          tags: ["GitHub", "Cairo", "TypeScript", "Code Review"],
        },
      ],
      badges: [
        {
          k: "AWS",
          title: "AWS Certified AI Practitioner (AIF-C01)",
          sub: "Amazon Web Services · Generative AI, ML & Cloud",
        },
        {
          k: "UCR",
          title: "B.Sc. in Business Informatics",
          sub: "University of Costa Rica · Coursework completed 2026",
        },
        {
          k: "GLOBAL",
          title: "International Hackathon in Thailand",
          sub: "Co-Founder of Citizen of Arcanis · Worldcoin Hackathon",
        },
      ],
    },
    contact: {
      title: "Let's build something together.",
      subtitle:
        "Available for Junior Full-Stack or Backend Developer roles in Costa Rica or remote worldwide.",
      copy: "Copy email",
      copied: "Copied!",
      cv: "Download CV",
      top: "Top",
    },
  },
}

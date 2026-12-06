const LANG_STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG = "pt";

const translations = {
  pt: {
    "meta.title": "Meu Portfolio",
    "nav.about": "Sobre",
    "nav.experience": "Experiencia",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "nav.contacts": "Contatos",
    "theme.label": "Tema",
    "theme.light": "Modo Claro",
    "theme.dark": "Modo Escuro",
    "lang.label": "EN",
    "lang.aria": "Mudar para inglês",
    "theme.aria": "Alternar tema",
    "brand.name": "João Victor",
    "brand.fullName": "João Victor Fagundes",
    "profile.greeting": "Olar, me chamo",
    "profile.role": "Desenvolvedor Full Stack",
    "profile.downloadCV": "Download CV",
    "profile.cvPath": "./assets/Curriculo_Joao_Victor_Fagundes1.pdf",
    "profile.contactInfo": "Contact Info",
    "profile.linkedin": "Meu perfil no LinkedIn",
    "profile.github": "Meu perfil no GitHub",
    "profile.imgAlt": "Foto de perfil de João Victor",
    "about.subtitle": "Saiba mais",
    "about.title": "Sobre mim",
    "about.experience": "Experiencia",
    "about.experienceDesc": "4+ anos <br />Desenvolvedor Full Stack",
    "about.education": "Escolaridade",
    "about.edu1": "Sistemas de Informação — Descomplica (2022–2026)",
    "about.edu2": "Desenvolvimento Full Stack — Cubos Academy (1.187h)",
    "about.edu3": "Inglês fluente",
    "about.p1":
      "<strong>Desenvolvedor Full Stack</strong> com mais de 4 anos em aplicações web e mobile. Atuo com interfaces em <strong>React.js</strong>, APIs REST em <strong>Node.js, Java, Spring Boot e .NET</strong>, e também com administração de infraestrutura. Evoluí plataformas SaaS, dashboards analíticos e financeiros e painéis administrativos, integrando front-end e back-end e mantendo sistemas internos. Trabalho com Git, SQL, MongoDB, AWS e Supabase, com foco em qualidade de código, desempenho, escalabilidade e nas necessidades do negócio.",
    "about.arrow": "Ir para experiência",
    "experience.subtitle": "Explore Minha",
    "experience.title": "Experiencia",
    "experience.skillsTitle": "Competências",
    "experience.frontend": "Front-end",
    "experience.backend": "Back-end",
    "experience.more": "Dados e infra",
    "experience.skilled": "Experiente",
    "experience.rest": "APIs REST",
    "career.title": "Trajetória",
    "career.cifra.title": "Desenvolvedor Full Stack",
    "career.cifra.meta": "CifraAds · out/2022 – dez/2026",
    "career.cifra.b1":
      "Arquitetura, manutenção e evolução do front-end de uma plataforma SaaS de gestão de afiliados e campanhas.",
    "career.cifra.b2":
      "Dashboards analíticos e financeiros e painéis administrativos com React.js, TypeScript e Tailwind CSS.",
    "career.cifra.b3":
      "Zustand, autenticação JWT, React Router, Axios, React Hook Form, Zod e visualizações com Recharts.",
    "career.cifra.b4":
      "APIs de gestão de agências de marketing com Java e Spring Boot, e aplicativo mobile em Flutter.",
    "career.marcos.title": "Desenvolvedor Full Stack",
    "career.marcos.meta": "Marcos Contabilidade · jan/2025 – set/2026",
    "career.marcos.b1":
      "Sistemas internos web e mobile com C#, Node.js, React, Flutter, SQL e Java com Spring Boot.",
    "career.marcos.b2":
      "Administração de servidores e da rede local que hospeda sistemas internos, em sua maioria Java e PHP.",
    "career.marcos.b3": "Deploy, manutenção de aplicações e suporte técnico no ambiente interno.",
    "career.vigor.title": "Desenvolvedor Full Stack",
    "career.vigor.meta": "Vigor Imobiliária · jan/2022 – out/2022",
    "career.vigor.b1": "API da aplicação em Node.js e, depois, em Java, com front-end em React.js.",
    "career.vigor.b2":
      "Upload de imagens na AWS e migração para o Supabase para reduzir o custo operacional.",
    "career.vigor.b3": "Deploy, versionamento com Git e alinhamento direto de requisitos com o cliente.",
    "experience.arrow": "Ir para projetos",
    "projects.subtitle": "Teste Meus Recentes",
    "projects.title": "Projetos",
    "projects.cifraAds": "CifraAds",
    "projects.cifraAdsImgAlt": "Captura da plataforma CifraAds",
    "projects.arrow": "Ir para contato",
    "contact.subtitle": "Entre em contato",
    "contact.title": "Me Contate",
    "footer.copyright": "Copyright © 2026 João Victor. Todos os direitos reservados.",
  },
  en: {
    "meta.title": "My Portfolio",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.contacts": "Contact",
    "theme.label": "Theme",
    "theme.light": "Light Mode",
    "theme.dark": "Dark Mode",
    "lang.label": "PT",
    "lang.aria": "Switch to Portuguese",
    "theme.aria": "Toggle theme",
    "brand.name": "John Victor",
    "brand.fullName": "John Victor Fagundes",
    "profile.greeting": "Hello, I'm",
    "profile.role": "Full Stack Developer",
    "profile.downloadCV": "Download CV",
    "profile.cvPath": "./assets/Joao_Victor_Fagundes_Resume_EN.pdf",
    "profile.contactInfo": "Contact Info",
    "profile.linkedin": "My LinkedIn profile",
    "profile.github": "My GitHub profile",
    "profile.imgAlt": "John Victor profile picture",
    "about.subtitle": "Get to know",
    "about.title": "About Me",
    "about.experience": "Experience",
    "about.experienceDesc": "4+ years <br />Full Stack Developer",
    "about.education": "Education",
    "about.edu1": "Information Systems — Descomplica (2022–2026)",
    "about.edu2": "Full Stack Software Development — Cubos Academy (1,187h)",
    "about.edu3": "Fluent English",
    "about.p1":
      "<strong>Full Stack Developer</strong> with 4+ years building web and mobile applications. I work on <strong>React.js</strong> interfaces, REST APIs with <strong>Node.js, Java, Spring Boot, and .NET</strong>, and infrastructure administration. I have evolved SaaS platforms, analytical and financial dashboards, and admin panels, connecting front end and back end and maintaining internal systems. I use Git, SQL, MongoDB, AWS, and Supabase, with a focus on code quality, performance, scalability, and business needs.",
    "about.arrow": "Go to experience",
    "experience.subtitle": "Explore My",
    "experience.title": "Experience",
    "experience.skillsTitle": "Skills",
    "experience.frontend": "Front-end",
    "experience.backend": "Back-end",
    "experience.more": "Data and infra",
    "experience.skilled": "Experienced",
    "experience.rest": "REST APIs",
    "career.title": "Career",
    "career.cifra.title": "Full Stack Developer",
    "career.cifra.meta": "CifraAds · Oct 2022 – Dec 2026",
    "career.cifra.b1":
      "Architecture, maintenance, and evolution of the front end of a SaaS platform for affiliate and campaign management.",
    "career.cifra.b2":
      "Analytical and financial dashboards and admin panels with React.js, TypeScript, and Tailwind CSS.",
    "career.cifra.b3":
      "Zustand, JWT authentication, React Router, Axios, React Hook Form, Zod, and charts with Recharts.",
    "career.cifra.b4":
      "Marketing-agency management APIs with Java and Spring Boot, plus a Flutter mobile app.",
    "career.marcos.title": "Full Stack Developer",
    "career.marcos.meta": "Marcos Contabilidade · Jan 2025 – Sep 2026",
    "career.marcos.b1":
      "Internal web and mobile systems with C#, Node.js, React, Flutter, SQL, and Java with Spring Boot.",
    "career.marcos.b2":
      "Administration of servers and the local network hosting internal systems, mostly Java and PHP.",
    "career.marcos.b3": "Deployment, application maintenance, and technical support in the internal environment.",
    "career.vigor.title": "Full Stack Developer",
    "career.vigor.meta": "Vigor Imobiliária · Jan 2022 – Oct 2022",
    "career.vigor.b1": "Application API in Node.js and later Java, with a React.js front end.",
    "career.vigor.b2": "Image uploads on AWS, later migrated to Supabase to cut operating costs.",
    "career.vigor.b3": "Deployment, Git version control, and direct requirement alignment with the client.",
    "experience.arrow": "Go to projects",
    "projects.subtitle": "Browse My Recent",
    "projects.title": "Projects",
    "projects.cifraAds": "CifraAds",
    "projects.cifraAdsImgAlt": "CifraAds platform screenshot",
    "projects.arrow": "Go to contact",
    "contact.subtitle": "Get in touch",
    "contact.title": "Contact Me",
    "footer.copyright": "Copyright © 2026 John Victor. All Rights Reserved.",
  },
};

let currentLang = DEFAULT_LANG;

function getSavedLang() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getBrowserLang() {
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "pt-BR"];

  for (const language of languages) {
    const code = language.toLowerCase();
    if (code.startsWith("pt")) return "pt";
    if (code.startsWith("en")) return "en";
  }

  return DEFAULT_LANG;
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
  }
}

function t(key) {
  return translations[currentLang]?.[key] ?? translations[DEFAULT_LANG]?.[key] ?? key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt));
  });

  document.title = t("meta.title");
  document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";
  document.documentElement.setAttribute("data-lang", currentLang);
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  applyTranslations();
  saveLang(lang);
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
}

function initLanguage() {
  const savedLang = getSavedLang();
  currentLang =
    savedLang && translations[savedLang] ? savedLang : getBrowserLang();
  applyTranslations();
}

window.i18n = { t, setLanguage, getCurrentLang: () => currentLang, initLanguage };

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();

  document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextLang = currentLang === "pt" ? "en" : "pt";
      setLanguage(nextLang);
    });
  });

  const cvDownloadBtn = document.getElementById("cv-download-btn");
  if (cvDownloadBtn) {
    cvDownloadBtn.addEventListener("click", () => {
      window.open(t("profile.cvPath"));
    });
  }
});

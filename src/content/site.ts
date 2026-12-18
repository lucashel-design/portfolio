// Personal data used across the site. One place to update links.
export const site = {
  name: "Lucas Helfensteller",
  email: "lucashel@hotmail.com",
  github: "https://github.com/lucashel-design",
  linkedin: "https://www.linkedin.com/in/lucas-helfensteller-54a195402/",
  // Static on purpose: `new Date()` would make every page dynamic.
  year: 2026,
} as const;

// The CVs in public/cv/. There is one per kind of role, not one per site
// language, so every visitor sees all of them (ADR 010). `role` and `language`
// are keys of dict.cv.roles and dict.cv.languages.
export const cvs = [
  { id: "frontend-en", role: "frontend", language: "en", file: "/cv/Lucas_Helfensteller_CV_Frontend_EN.pdf" },
  { id: "support-en", role: "support", language: "en", file: "/cv/Lucas_Helfensteller_CV_Support_EN.pdf" },
  { id: "support-es", role: "support", language: "es", file: "/cv/Lucas_Helfensteller_CV_Soporte_ES.pdf" },
] as const;

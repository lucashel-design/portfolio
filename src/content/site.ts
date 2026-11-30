// Personal data used across the site. One place to update links.
export const site = {
  name: "Lucas Helfensteller",
  email: "lucashel@hotmail.com",
  github: "https://github.com/lucashel-design",
  linkedin: "https://www.linkedin.com/in/lucas-helfensteller-54a195402/",
  // Set to true once the PDFs exist in public/cv/ (cv-en.pdf, cv-es.pdf, cv-pt.pdf).
  // Until then the "Download CV" buttons are hidden instead of pointing to a 404.
  cvAvailable: false,
  // Static on purpose: `new Date()` would make every page dynamic.
  year: 2026,
} as const;

export const cvPath = (locale: string) => `/cv/cv-${locale}.pdf`;

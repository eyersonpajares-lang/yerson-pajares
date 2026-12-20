// Public URL of the site. Google only indexes URLs that actually load, so this
// must be a domain that serves the site. Order: explicit override, then the
// production domain Vercel assigns (follows a custom domain once one is added),
// then the current Vercel URL.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://yerson-pajares.vercel.app");

export const settings = {
  fullName: "Edwin Yerson Pajares Alvitres",
  displayName: "Yerson Pajares",
  shortName: "YP",
  role: {
    es: "Ingeniero Civil",
    en: "Civil Engineer",
  },
  positioning: "Project Controls · Planning · Construction · AI",
  email: "eyersonpajares@gmail.com",
  phone: "+51 955 879 836",
  phoneHref: "+51955879836",
  linkedinUrl: "https://www.linkedin.com/in/yersonpajares",
  cv: {
    es: "/cv/yerson-pajares-cv-es.pdf",
    en: "/cv/yerson-pajares-cv-en.pdf",
  },
  site: {
    url: siteUrl.replace(/\/$/, ""),
    title: "Yerson Pajares — Project Controls, Planning & Construction",
    description:
      "Civil Engineer specializing in Project Controls, Planning, Primavera P6, Construction and AI-driven project systems.",
  },
};

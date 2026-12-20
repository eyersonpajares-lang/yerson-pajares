import { Hero } from "@/sections/Hero";
import { FeaturedExperience } from "@/sections/FeaturedExperience";
import { PersonalProjectsPreview } from "@/sections/PersonalProjectsPreview";
import { LatestIdeas } from "@/sections/LatestIdeas";
import { Contact } from "@/sections/Contact";
import { getPublicProjects } from "@/lib/supabase/queries/projects";
import { getPublicExperiences } from "@/lib/supabase/queries/experiences";
import { settings } from "@/lib/data/settings";

// Structured data so Google knows this page is about Yerson Pajares.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: settings.displayName,
  alternateName: settings.fullName,
  jobTitle: settings.role.en,
  description: settings.site.description,
  url: settings.site.url,
  image: `${settings.site.url}/images/yerson-pajares.png`,
  sameAs: [settings.linkedinUrl],
  knowsAbout: [
    "Project Controls",
    "Planning & Scheduling",
    "Primavera P6",
    "Construction",
    "Artificial Intelligence",
  ],
};

export default async function Home() {
  const [projects, experiences] = await Promise.all([
    getPublicProjects(),
    getPublicExperiences(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <FeaturedExperience experiences={experiences} />
      <PersonalProjectsPreview projects={projects} />
      <LatestIdeas />
      <Contact />
    </>
  );
}

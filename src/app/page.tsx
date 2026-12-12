import { HeroSection } from "@/components/sections/HeroSection";
import { HomeShowcase } from "@/components/sections/HomeShowcase";
import { getProfile, getProjects, getSiteUrl, getSkills } from "@/lib/data";

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const siteUrl = getSiteUrl();
  const skills = getSkills()
    .filter((group) => group.category !== "Currently Exploring")
    .flatMap((group) =>
      group.items.map((skill) => skill.name),
    );

  const knowsAbout = Array.from(new Set(skills));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: siteUrl,
        inLanguage: "en-US",
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        jobTitle: profile.title,
        description: profile.tagline,
        url: siteUrl,
        image: {
          "@type": "ImageObject",
          url: `${siteUrl}${profile.avatarUrl}`,
          width: 1728,
          height: 2304,
        },
        email: `mailto:${profile.socials.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Yogyakarta",
          addressCountry: "ID",
        },
        sameAs: [profile.socials.github, profile.socials.linkedin],
        knowsAbout,
      },
      {
        "@type": "WebSite",
        name: `${profile.name} Portfolio`,
        url: siteUrl,
        inLanguage: "en-US",
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD serialized via JSON.stringify
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection profile={profile} />
        <HomeShowcase projects={projects} />
      </main>
    </>
  );
}

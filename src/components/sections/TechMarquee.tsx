import Image from "next/image";
import type { SkillCategory } from "@/types";
import { SkillIcon } from "@/components/ui/SkillIcon";

const featuredNames = [
  "React",
  "Next.js",
  "Nuxt.js",
  "TypeScript",
  "JavaScript",
  "Vue.js",
  "Tailwind CSS",
  "Node.js",
  "Laravel",
  "PHP",
  "MySQL",
  "Docker",
  "Vercel",
];

const logoFiles: Record<string, string> = {
  React: "/logo/react.svg",
  "Next.js": "/logo/nextjs.svg",
  "Nuxt.js": "/logo/nuxt.svg",
  TypeScript: "/logo/typescript.svg",
  JavaScript: "/logo/javascript.svg",
  "Vue.js": "/logo/vue.svg",
  "Tailwind CSS": "/logo/tailwindcss.svg",
  "Node.js": "/logo/nodejs.svg",
  Laravel: "/logo/laravel.svg",
  PHP: "/logo/php.svg",
  MySQL: "/logo/mysql.svg",
  Docker: "/logo/docker.svg",
  Vercel: "/logo/vercel.svg",
};
// const wordmarkNames = new Set();

export function TechMarquee({ skills }: { skills: SkillCategory[] }) {
  const items = skills
    .flatMap((category) => category.items)
    .filter((skill) => featuredNames.includes(skill.name));

  return (
    <section
      className="tech-ribbon section-shell"
      aria-labelledby="tech-ribbon-title"
    >
      <h2 id="tech-ribbon-title" className="sr-only">
        Teknologi yang saya gunakan
      </h2>
      <p id="tech-ribbon-instructions" className="sr-only">
        Arahkan pointer atau fokuskan pita ini untuk menghentikan animasi.
      </p>
      <div
        className="tech-marquee-window"
        role="group"
        tabIndex={0}
        aria-label="Logo teknologi utama"
        aria-describedby="tech-ribbon-instructions"
      >
        <div className="tech-marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul className="tech-marquee-group" key={copy}>
              {items.map((skill) => (
                <li className="tech-marquee-item" key={`${copy}-${skill.name}`}>
                  {logoFiles[skill.name] ? (
                    <Image
                      src={logoFiles[skill.name]}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                    />
                  ) : (
                    <SkillIcon slug={skill.icon} name={skill.name} />
                  )}
                  {<span>{skill.name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <ul className="sr-only" aria-label="Teknologi utama">
        {items.map((skill) => (
          <li key={skill.name}>{skill.name}</li>
        ))}
      </ul>
    </section>
  );
}

import {
  ArrowRight,
  BracketsCurly,
  ChartLineUp,
  Code,
  Database,
  Globe,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { Experience, Project } from "@/types";

const selectedProjectSlugs = [
  "khayangan-cloud-orchestrator",
  "parisada-meet",
  "sleman-mart",
  "taman-budaya-yogyakarta",
];
const summaries: Record<string, string> = {
  "khayangan-cloud-orchestrator":
    "Portal untuk mengonfigurasi server cloud, melakukan pemesanan, dan memantau virtual machine.",
  "parisada-meet":
    "Aplikasi konferensi video internal dengan komunikasi real-time dan perekaman di sisi server.",
  "sleman-mart":
    "Etalase digital produk UMKM Sleman dengan katalog, keranjang, dan alur pemesanan online.",
  "taman-budaya-yogyakarta":
    "Sistem reservasi fasilitas dan pengelolaan jadwal untuk Taman Budaya Yogyakarta.",
};
const roles: Record<string, string> = {
  "khayangan-cloud-orchestrator": "Frontend Engineer · Portal pengguna",
  "parisada-meet": "Full-stack Engineer",
  "sleman-mart": "Frontend Engineer · Storefront",
  "taman-budaya-yogyakarta": "Full-stack Web Developer",
};
const projectTitles: Record<string, string> = {
  "sleman-mart": "Sleman Mart",
  "taman-budaya-yogyakarta": "Taman Budaya Yogyakarta",
};
const capabilities = [
  {
    title: "Aplikasi Web",
    description:
      "Mengembangkan alur aplikasi sesuai kebutuhan produk atau bisnis, dari struktur halaman hingga integrasi layanan backend.",
    icon: Code,
    color: "capability-peach",
  },
  {
    title: "Dashboard & Sistem Bisnis",
    description:
      "Membuat alat untuk mengelola data, aktivitas, dokumen, dan proses operasional.",
    icon: ChartLineUp,
    color: "capability-sage",
  },
  {
    title: "Pengembangan Frontend",
    description:
      "Membangun antarmuka responsif dan interaksi yang mudah dipahami menggunakan React, Next.js, dan teknologi web lainnya.",
    icon: BracketsCurly,
    color: "capability-blue",
  },
  {
    title: "Backend & Integrasi API",
    description:
      "Menghubungkan REST API, autentikasi, dan database agar bagian aplikasi bekerja bersama.",
    icon: Database,
    color: "capability-paper",
  },
  {
    title: "Website Bisnis",
    description:
      "Membuat website informatif dan responsif yang membantu calon pelanggan memahami layanan atau produk bisnis.",
    icon: Globe,
    color: "capability-peach",
  },
];
function dateRange(start: string, end: string) {
  const format = (value: string) => {
    const [year, month] = value.split("-");
    const monthName = new Intl.DateTimeFormat("id-ID", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)));
    return `${monthName} ${year}`;
  };
  return `${format(start)} – ${format(end)}`;
}

export function HomeShowcase({
  projects,
  experiences,
}: {
  projects: Project[];
  experiences: Experience[];
}) {
  const selected = selectedProjectSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
  return (
    <>
      <section
        id="projects"
        className="selected-work section-shell"
        aria-labelledby="selected-work-title"
      >
        <div className="work-heading">
          <div>
            <p className="eyebrow">Karya pilihan</p>
            <h2 id="selected-work-title" className="editorial-heading">
              Beberapa sistem dan aplikasi yang pernah saya bangun.
            </h2>
          </div>
          <Link className="text-link work-archive-link" href="/projects">
            Lihat Semua Proyek <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="project-grid" data-reveal>
          {selected.map((project, index) => (
            <article
              className={`project-card project-card-${index + 1}`}
              key={project.slug}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-card-link"
              >
                <div className="project-card-image">
                  <Image
                    src={project.thumbnail}
                    alt={`Tampilan aplikasi ${project.name}`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1023px) 50vw, 58vw"
                    className="object-contain"
                  />
                </div>
                <div className="project-card-copy">
                  <div className="project-card-heading">
                    <p className="project-category">{project.category}</p>
                    <h3>{projectTitles[project.slug] ?? project.name}</h3>
                  </div>
                  <div className="project-card-details">
                    <p className="project-card-description">
                      {summaries[project.slug] ?? project.shortDescription}
                    </p>
                    <p className="project-role">
                      Peran: {roles[project.slug] ?? project.position}
                    </p>
                    <ul
                      className="project-tech-list"
                      aria-label="Teknologi yang digunakan"
                    >
                      {project.techStack.slice(0, 3).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section
        className="capabilities section-shell"
        aria-labelledby="capabilities-title"
      >
        <div className="section-intro">
          <p className="eyebrow">Yang saya bangun</p>
          <h2 id="capabilities-title" className="editorial-heading">
            Solusi web untuk kebutuhan sehari-hari.
          </h2>
          <p className="body-copy">
            Saya membantu menerjemahkan kebutuhan pengguna dan bisnis menjadi
            aplikasi yang bisa digunakan.
          </p>
        </div>
        <div className="capability-list" data-reveal>
          {capabilities.map(({ title, description, icon: Icon, color }, i) => (
            <article className={`capability ${color}`} key={title}>
              <div className="capability-topline">
                <span className="capability-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <span className="capability-index">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        className="about-section section-shell home-experience"
        aria-labelledby="home-experience-title"
      >
        <div className="about-section-heading">
          <p className="eyebrow">Pengalaman</p>
          <h2 id="home-experience-title" className="editorial-heading">
            Pengalaman mengembangkan sistem digital.
          </h2>
        </div>
        <div className="experience-list">
          {experiences.map((exp) => (
            <article
              className="experience-row"
              key={`${exp.company}-${exp.position}`}
            >
              <div className="experience-title-block">
                <h3>{exp.position}</h3>
                <p>{exp.company}</p>
              </div>
              <p className="experience-dates">
                {dateRange(exp.startDate, exp.endDate)}
              </p>
              <ul>
                {exp.contributions.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/about">
          Lihat pengalaman lengkap <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
      <section
        className="contact-callout section-shell"
        aria-labelledby="contact-title"
      >
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="eyebrow">Mari berdiskusi</p>
            <h2 id="contact-title" className="editorial-heading">
              Punya proyek atau kesempatan untuk berkolaborasi?
            </h2>
            <p className="body-copy">
              Terbuka untuk kesempatan kerja, proyek freelance, dan kolaborasi
              pengembangan aplikasi web.
            </p>
            <Link className="button button-dark" href="/contact">
              Hubungi Saya <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="contact-workspace">
            <Image
              src="/images/workspace-still-life.webp"
              alt="Meja kerja dengan laptop, buku catatan, dan tanaman"
              fill
              sizes="(max-width: 700px) 100vw, 38vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}

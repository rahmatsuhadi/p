import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjects, getSiteUrl } from "@/lib/data";

export const alt =
  "Studi kasus proyek oleh Rahmat Suhadi, Full-stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const host = new URL(getSiteUrl()).host;
  const title = project?.name ?? "Studi kasus proyek";
  const category = project?.category ?? "Karya pilihan";
  const role = project?.position ?? "Full-stack Web Developer";
  const stack = project?.techStack.slice(0, 4) ?? [];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#F7F4EE",
        color: "#22231F",
        padding: "52px 64px",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: "25px", fontWeight: 700 }}>
          Rahmat<span style={{ color: "#72503E" }}>.</span>
        </span>
        <span
          style={{
            color: "#625F59",
            fontFamily: "sans-serif",
            fontSize: "18px",
          }}
        >
          {category}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          border: "1px solid #E4DED4",
          borderRadius: "24px",
          backgroundColor: "#FFFEFA",
          padding: "38px 44px",
        }}
      >
        <span
          style={{
            color: "#72503E",
            fontFamily: "sans-serif",
            fontSize: "18px",
          }}
        >
          {role}
        </span>
        <span
          style={{
            fontSize: "54px",
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </span>
        <span
          style={{
            color: "#4C4A44",
            fontFamily: "sans-serif",
            fontSize: "21px",
            lineHeight: 1.4,
          }}
        >
          {project?.shortDescription ??
            "Catatan proyek pengembangan aplikasi web oleh Rahmat Suhadi."}
        </span>
        <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
          {stack.map((technology) => (
            <span
              key={technology}
              style={{
                border: "1px solid #E4DED4",
                borderRadius: "999px",
                backgroundColor: "#F7F4EE",
                padding: "7px 14px",
                color: "#4C4A44",
                fontFamily: "sans-serif",
                fontSize: "16px",
              }}
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#625F59",
          fontFamily: "sans-serif",
          fontSize: "17px",
        }}
      >
        <span>Studi kasus proyek</span>
        <span>{host}</span>
      </div>
    </div>,
    size,
  );
}

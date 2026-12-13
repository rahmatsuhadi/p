import { ImageResponse } from "next/og";
import { getSiteUrl } from "@/lib/data";

export const alt =
  "Rahmat Suhadi, Full-stack Web Developer di Yogyakarta, Indonesia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const host = new URL(getSiteUrl()).host;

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
        padding: "58px 68px",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "27px", fontWeight: 700 }}>
          Rahmat<span style={{ color: "#72503E" }}>.</span>
        </span>
        <span
          style={{
            color: "#625F59",
            fontFamily: "sans-serif",
            fontSize: "18px",
          }}
        >
          Yogyakarta, Indonesia
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          border: "1px solid #E4DED4",
          borderRadius: "24px",
          backgroundColor: "#FFFEFA",
          padding: "42px 48px",
        }}
      >
        <span
          style={{
            color: "#72503E",
            fontFamily: "sans-serif",
            fontSize: "19px",
          }}
        >
          Full-stack Web Developer
        </span>
        <span
          style={{
            fontSize: "64px",
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
          }}
        >
          Antarmuka yang jelas.
          <br />
          Sistem yang andal.
        </span>
        <span
          style={{
            color: "#4C4A44",
            fontFamily: "sans-serif",
            fontSize: "23px",
          }}
        >
          Aplikasi web, dashboard, dan sistem digital.
        </span>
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
        <span>React · Next.js · Nuxt · TypeScript</span>
        <span>{host}</span>
      </div>
    </div>,
    size,
  );
}

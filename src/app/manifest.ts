import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rahmat Suhadi | Full-stack Web Developer",
    short_name: "Rahmat Suhadi",
    description:
      "Full-stack Web Developer di Yogyakarta yang membangun aplikasi web, dashboard, dan sistem digital.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4EE",
    theme_color: "#F7F4EE",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

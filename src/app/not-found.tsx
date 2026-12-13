import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main-content" className="page-main not-found-main">
      <div className="not-found-content">
        <p className="eyebrow">404 / Halaman tidak ditemukan</p>
        <h1 className="editorial-heading">Halaman ini tidak tersedia.</h1>
        <p className="body-copy">
          Alamat mungkin berubah atau halaman sudah tidak tersedia.
        </p>
        <Link href="/" className="button button-dark">
          <ArrowLeft size={16} aria-hidden="true" /> Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

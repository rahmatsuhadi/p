"use client";

import { ArrowClockwise } from "@phosphor-icons/react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="page-main not-found-main">
      <div className="not-found-content">
        <p className="eyebrow">Terjadi kendala</p>
        <h1 className="editorial-heading">Halaman ini gagal dimuat.</h1>
        <p className="body-copy">
          Coba muat ulang halaman ini. Jika kendala berlanjut, silakan hubungi
          saya.
        </p>
        <button type="button" onClick={reset} className="button button-dark">
          <ArrowClockwise size={17} aria-hidden="true" /> Coba Lagi
        </button>
      </div>
    </main>
  );
}

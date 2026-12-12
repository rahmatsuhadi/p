import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main-content" className="page-main not-found-main">
      <div className="not-found-content">
        <p className="eyebrow">404 / Page not found</p>
        <h1 className="editorial-heading">This page isn’t here.</h1>
        <p className="body-copy">
          The address may have changed or the page may no longer be available.
        </p>
        <Link href="/" className="button button-dark">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Home
        </Link>
      </div>
    </main>
  );
}

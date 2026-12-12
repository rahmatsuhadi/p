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
        <p className="eyebrow">Something went wrong</p>
        <h1 className="editorial-heading">This page didn’t load.</h1>
        <p className="body-copy">
          Try loading this page again. If the problem continues, please get in
          touch.
        </p>
        <button type="button" onClick={reset} className="button button-dark">
          <ArrowClockwise size={17} aria-hidden="true" /> Try Again
        </button>
      </div>
    </main>
  );
}

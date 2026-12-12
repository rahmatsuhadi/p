"use client";

import {
  CaretLeft,
  CaretRight,
  MagnifyingGlassPlus,
  X,
} from "@phosphor-icons/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ScreenshotLightboxProps {
  screenshots: string[];
  projectName: string;
}

export function ScreenshotLightbox({
  screenshots,
  projectName,
}: ScreenshotLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((index) =>
      index === null
        ? null
        : (index - 1 + screenshots.length) % screenshots.length,
    );
  }, [screenshots.length]);
  const next = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index + 1) % screenshots.length,
    );
  }, [screenshots.length]);

  useEffect(() => {
    if (activeIndex === null || !dialogRef.current) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const dialog = dialogRef.current;
    const closeButton = dialog.querySelector<HTMLButtonElement>(
      "[data-dialog-close]",
    );
    document.body.style.overflow = "hidden";
    closeButton?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        prev();
      } else if (event.key === "ArrowRight") {
        next();
      } else if (event.key === "Tab") {
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeIndex, close, next, prev]);

  useGSAP(
    () => {
      if (activeIndex === null || !mediaRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        mediaRef.current,
        { autoAlpha: 0, scale: 0.985 },
        { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power2.out" },
      );
    },
    { dependencies: [activeIndex] },
  );

  return (
    <>
      <div className="screenshot-list">
        {screenshots.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Enlarge screenshot ${index + 1} of ${screenshots.length} for ${projectName}`}
            className="screenshot-trigger"
          >
            <span className="screenshot-image">
              <Image
                src={src}
                alt={`${projectName} interface screenshot ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-contain"
              />
            </span>
            <span className="screenshot-expand">
              <MagnifyingGlassPlus size={15} aria-hidden="true" /> View larger
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="screenshot-dialog-title"
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
          className="screenshot-dialog"
        >
          <div className="screenshot-dialog-content">
            <div className="screenshot-dialog-topline">
              <div>
                <p id="screenshot-dialog-title">{projectName}</p>
                <span>
                  Screenshot {activeIndex + 1} of {screenshots.length}
                </span>
              </div>
              <button
                type="button"
                data-dialog-close
                onClick={close}
                aria-label="Close screenshot viewer"
                className="screenshot-dialog-close"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <div ref={mediaRef} className="screenshot-dialog-media">
              <Image
                src={screenshots[activeIndex]}
                alt={`${projectName} interface screenshot ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {screenshots.length > 1 && (
              <div className="screenshot-dialog-controls">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous screenshot"
                >
                  <CaretLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next screenshot"
                >
                  <CaretRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

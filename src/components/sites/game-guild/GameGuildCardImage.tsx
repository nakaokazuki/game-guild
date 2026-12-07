"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { getDeckEvalHrefForCard } from "@/data/gameGuildDecks";

type GameGuildCardImageProps = {
  name: string;
  src?: string;
  className?: string;
};

type OriginRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

function resolveEvalHref(cardName: string, pathname: string): string {
  const matched = getDeckEvalHrefForCard(cardName);
  if (matched) return matched;

  const deckMatch = pathname.match(
    /^\/pokemon-tcg-pocket\/decks\/([^/]+)/,
  );
  if (deckMatch) {
    return `/pokemon-tcg-pocket/decks/${deckMatch[1]}#i-2`;
  }
  return "/pokemon-tcg-pocket/articles";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function GameGuildCardImage({
  name,
  src,
  className,
}: GameGuildCardImageProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [origin, setOrigin] = useState<OriginRect | null>(null);
  const [settled, setSettled] = useState(false);
  const thumbRef = useRef<HTMLImageElement>(null);
  const lightboxImgRef = useRef<HTMLImageElement>(null);
  const pathname = usePathname();
  const evalHref = resolveEvalHref(name, pathname);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const img = lightboxImgRef.current;
    if (!img) return;

    if (!origin || prefersReducedMotion()) {
      setSettled(true);
      return;
    }

    const runFlip = () => {
      const dest = img.getBoundingClientRect();
      if (dest.width < 1 || dest.height < 1) return false;

      const dx = origin.left - dest.left;
      const dy = origin.top - dest.top;
      const sx = origin.width / dest.width;
      const sy = origin.height / dest.height;

      img.style.transformOrigin = "top left";
      img.style.transition = "none";
      img.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          img.style.transition =
            "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
          img.style.transform = "translate(0, 0) scale(1, 1)";
        });
      });

      const onEnd = (e: TransitionEvent) => {
        if (e.propertyName !== "transform") return;
        img.removeEventListener("transitionend", onEnd);
        img.style.transition = "";
        img.style.transform = "";
        img.style.transformOrigin = "";
        setSettled(true);
      };
      img.addEventListener("transitionend", onEnd);
      return true;
    };

    if (runFlip()) return;

    const onLoad = () => {
      runFlip();
    };
    img.addEventListener("load", onLoad);
    return () => {
      img.removeEventListener("load", onLoad);
    };
  }, [open, origin]);

  const openLightbox = () => {
    const rect = thumbRef.current?.getBoundingClientRect();
    if (rect) {
      setOrigin({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      });
    } else {
      setOrigin(null);
    }
    setSettled(false);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setOrigin(null);
    setSettled(false);
    const img = lightboxImgRef.current;
    if (img) {
      img.style.transition = "";
      img.style.transform = "";
      img.style.transformOrigin = "";
    }
  };

  if (!src) {
    return (
      <div className={className}>
        <div className="gg-recipe-card__placeholder">
          <span>{name}</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className={`gg-card-zoom ${className ?? ""}`.trim()}
        onClick={openLightbox}
        aria-label={`${name}を拡大表示`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={thumbRef}
          src={src}
          alt={name}
          loading="lazy"
          className={open ? "gg-card-zoom__thumb is-open" : "gg-card-zoom__thumb"}
        />
      </button>

      {mounted && open
        ? createPortal(
            <div
              className="gg-card-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={name}
              onClick={close}
            >
              <div
                className="gg-card-lightbox__panel"
                onClick={(e) => e.stopPropagation()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={lightboxImgRef}
                  src={src}
                  alt={name}
                  className="gg-card-lightbox__img"
                />
                <ul
                  className={`gg-guide-links gg-card-lightbox__links${
                    settled ? " is-visible" : ""
                  }`}
                >
                  <li>
                    <a href={evalHref}>{name}の評価を見る</a>
                  </li>
                </ul>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

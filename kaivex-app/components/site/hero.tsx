"use client";

import * as React from "react";
import { ArrowRight, Check, Plus } from "lucide-react";

import { useSolutionsModal } from "@/components/site/solutions-modal";

const HERO_CARDS = [
  "/assets/hero-card-01.webp",
  "/assets/hero-card-02.webp",
  "/assets/hero-card-03.webp",
  "/assets/hero-card-04.webp",
  "/assets/hero-card-05.webp",
];

export function Hero() {
  const copyRef = React.useRef<HTMLDivElement>(null);
  const visualRef = React.useRef<HTMLDivElement>(null);
  const { openModal } = useSolutionsModal();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const copy = copyRef.current;
    const visual = visualRef.current;
    if (!copy || !visual) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (y > vh * 1.25) return;

      const fade = Math.max(0, 1 - y / (vh * 0.82));
      copy.style.opacity = fade.toFixed(3);
      copy.style.transform = `translate3d(0, ${(y * 0.035).toFixed(2)}px, 0)`;
      visual.style.transform = `translate3d(0, ${(y * 0.075).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      copy.style.opacity = "";
      copy.style.transform = "";
      visual.style.transform = "";
    };
  }, []);

  return (
    <header className="hero" id="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy" id="heroCopy" ref={copyRef}>
          <span className="eyebrow" data-reveal>
            AI · Web · Mobile · Vision
          </span>
          <h1 data-reveal data-delay="80">
            Software
            <br />
            That <em>Ships</em>
          </h1>
          <p className="hero-lead" data-reveal data-delay="160">
            Kaivex designs and engineers AI, web, and mobile products that make
            it out of the deck and into the real world.
          </p>
          <div className="hero-actions" data-reveal data-delay="240">
            <a className="btn" href="#contact">
              Start a project
              <ArrowRight aria-hidden="true" />
            </a>
            <button type="button" className="btn-ghost" onClick={openModal}>
              Explore solutions
              <Plus aria-hidden="true" />
            </button>
          </div>
          <ul className="hero-meta" data-reveal data-delay="320">
            <li>
              <Check aria-hidden="true" />
              Senior engineers
            </li>
            <li>
              <Check aria-hidden="true" />
              Production-ready
            </li>
            <li>
              <Check aria-hidden="true" />
              End-to-end delivery
            </li>
          </ul>
        </div>

        <div className="hero-visual" id="heroVisual" ref={visualRef} aria-hidden="true">
          <div className="hero-collage" data-reveal data-delay="120">
            {HERO_CARDS.map((src) => (
              <figure className="hero-card" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  width={640}
                  height={400}
                  draggable={false}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

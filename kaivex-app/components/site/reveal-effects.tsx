"use client";

import * as React from "react";

export function RevealEffects() {
  React.useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    elements.forEach((element) => {
      if (element.dataset.delay) {
        element.style.setProperty(
          "--reveal-delay",
          `${element.dataset.delay}ms`
        );
      }
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    // Safety net for anchor jumps: anything the reader has passed is shown,
    // so no section can stay hidden above the viewport.
    let ticking = false;
    const revealPassedElements = () => {
      for (const element of elements) {
        if (element.classList.contains("is-visible")) continue;
        if (element.getBoundingClientRect().top < window.innerHeight * 0.95) {
          element.classList.add("is-visible");
        }
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        revealPassedElements();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    revealPassedElements();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}

"use client";

import * as React from "react";
import { X } from "lucide-react";

type SolutionsModalContextValue = {
  openModal: () => void;
};

const SolutionsModalContext =
  React.createContext<SolutionsModalContextValue | null>(null);

export function useSolutionsModal() {
  const context = React.useContext(SolutionsModalContext);
  if (!context) {
    throw new Error(
      "useSolutionsModal must be used inside SolutionsModalProvider"
    );
  }
  return context;
}

const CAPABILITIES = [
  {
    name: "Web Engineering",
    description:
      "High-performance web apps, SaaS platforms, and scalable cloud APIs.",
  },
  {
    name: "Mobile App Dev",
    description:
      "Native & cross-platform iOS and Android products built for speed.",
  },
  {
    name: "AI & Machine Learning",
    description:
      "LLM workflows, predictive models, and production MLOps pipelines.",
  },
  {
    name: "Computer Vision",
    description:
      "Real-time detection, inspection, segmentation, and edge inference.",
  },
  {
    name: "Custom Solutions",
    description:
      "End-to-end internal tools, integrations, and bespoke architecture.",
  },
];

export function SolutionsModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedCap, setSelectedCap] = React.useState(CAPABILITIES[0].name);
  const [status, setStatus] = React.useState("");
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const lastFocused = React.useRef<HTMLElement | null>(null);

  const openModal = React.useCallback(() => {
    lastFocused.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setIsOpen(true);
  }, []);

  const closeModal = React.useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => lastFocused.current?.focus(), 0);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeModal]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    setStatus(
      `Thanks, ${name || "there"}! Your ${selectedCap} brief has been logged for the Kaivex team.`
    );
    event.currentTarget.reset();
  };

  return (
    <SolutionsModalContext.Provider value={{ openModal }}>
      {children}

      <div
        className={`modal-backdrop${isOpen ? " open" : ""}`}
        id="solutionsModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}
      >
        <div className="modal-card">
          <div className="modal-header">
            <h3 className="modal-title" id="modalTitle">
              Kaivex Capabilities
            </h3>
            <button
              type="button"
              className="modal-close"
              id="modalClose"
              aria-label="Close dialog"
              ref={closeRef}
              onClick={closeModal}
            >
              <X size={18} strokeWidth={1.8} />
            </button>
          </div>

          <p className="modal-sub">
            Select a practice area to tailor your project brief. Our engineering
            teams ship production web platforms, mobile apps, AI/ML pipelines,
            computer vision models, and custom software.
          </p>

          <div className="cap-grid" id="capGrid">
            {CAPABILITIES.map((capability) => {
              const isSelected = selectedCap === capability.name;
              return (
                <button
                  key={capability.name}
                  type="button"
                  className={`cap-item${isSelected ? " selected" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCap(capability.name);
                    setStatus(`Selected focus: ${capability.name}`);
                  }}
                >
                  <strong>{capability.name}</strong>
                  <span>{capability.description}</span>
                </button>
              );
            })}
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
            <div className="inquiry-row">
              <input
                type="text"
                className="inquiry-input"
                id="inqName"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
              />
              <input
                type="email"
                className="inquiry-input"
                id="inqEmail"
                name="email"
                placeholder="Work email"
                autoComplete="email"
                required
              />
            </div>
            <textarea
              className="inquiry-input"
              id="inqBrief"
              name="brief"
              rows={3}
              placeholder="Tell us about what you're building..."
              required
            />
            <button type="submit" className="inquiry-submit">
              Request Proposal
            </button>
            <div className="inquiry-status" role="status" aria-live="polite">
              {status}
            </div>
          </form>
        </div>
      </div>
    </SolutionsModalContext.Provider>
  );
}

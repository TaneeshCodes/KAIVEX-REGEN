"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { SERVICES } from "@/lib/services";

// The morph card measures both of its ghost faces on mount, so it is safest
// to render it on the client only. The skeleton keeps the grid from shifting.
const ReadingMorphCard = dynamic(
  () => import("@/components/ui/reading-morph-card"),
  {
    ssr: false,
    loading: () => <div className="service-card-skeleton" aria-hidden="true" />,
  }
);

export function ServicesSection() {
  const startProject = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="section" id="services" data-nav-section="services">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal>
            What we build
          </span>
          <h2 className="section-title" data-reveal data-delay="80">
            Services that turn ideas into <em>working software.</em>
          </h2>
          <p className="section-lead" data-reveal data-delay="150">
            One team across product thinking, design, and engineering — so
            strategy, interface, and code move together.
          </p>
        </div>

        <div className="services-band" data-reveal>
          <video
            className="services-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source
              src="/White_clouds_drifting_in_sky_232d021e_1080p.mp4"
              type="video/mp4"
            />
          </video>
          <div className="services-band-inner">
            <h3>From first sketch to shipped system.</h3>
            <div className="services-chips">
              <span>Discovery</span>
              <span>Product design</span>
              <span>Engineering</span>
              <span>Launch</span>
            </div>
          </div>
        </div>

        <div className="service-showcase" data-reveal data-delay="80">
          <div className="service-card-stage">
            {SERVICES.map((service) => (
              <ReadingMorphCard
                key={service.id}
                title={service.cardTitle}
                author={service.cardAuthor}
                synopsis={service.synopsis}
                stats={service.stats}
                scenes={service.scenes}
                resumeLabel="Start a project"
                onResume={startProject}
                width="min(460px, 100%)"
                height="560px"
                fontHref={null}
                roleDescription="service card"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

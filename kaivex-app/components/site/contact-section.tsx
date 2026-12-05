"use client";

import * as React from "react";
import { Check, Mail } from "lucide-react";

const SERVICE_TAGS = [
  "AI & ML",
  "Web Development",
  "Mobile Apps",
  "Computer Vision",
  "Custom Software",
  "Other",
];

export function ContactSection() {
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    setSending(false);
    setSent(true);
  };

  return (
    <section
      className="contact-section"
      id="contact"
      data-nav-section="contact"
      aria-labelledby="contactTitle"
    >
      <div className="contact-frame">
        <video
          className="contact-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260602_150901_c45b90ec-18d7-42ff-90e2-b95d7109e330.mp4"
            type="video/mp4"
          />
        </video>
        <div className="contact-shade" aria-hidden="true" />

        <div className="contact-content">
          <div className="contact-spacer" aria-hidden="true" />
          <div className="contact-bottom">
            <h2 className="contact-headline" id="contactTitle" data-reveal>
              We craft bold ideas
              <br />
              and ship them as <em>products.</em>
            </h2>

            <div className="contact-card" data-reveal data-delay="100">
              <h2>
                Say hello! <span aria-hidden="true">✦</span>
              </h2>

              <div className="contact-meta">
                <div className="contact-meta-copy">
                  <span className="contact-meta-label">Project inquiries</span>
                  <span className="contact-meta-value">
                    Tell us what you&apos;re looking to build
                  </span>
                </div>
                <span className="contact-meta-icon" aria-hidden="true">
                  <Mail />
                </span>
              </div>

              <div className="contact-divider">
                <span>OR</span>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                {sent ? (
                  <div
                    className="contact-success"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="contact-success-mark" aria-hidden="true">
                      <Check size={22} strokeWidth={2} />
                    </span>
                    <h3>You&apos;re all set!</h3>
                    <p>Expect a reply within 24 hours.</p>
                  </div>
                ) : (
                  <div className="contact-form-fields">
                    <label className="contact-form-label" htmlFor="contactMessage">
                      Tell us about your vision
                    </label>
                    <div className="contact-input-row">
                      <input
                        className="contact-input"
                        type="text"
                        id="contactName"
                        name="name"
                        placeholder="Full name"
                        autoComplete="name"
                        required
                      />
                      <input
                        className="contact-input"
                        type="email"
                        id="contactEmail"
                        name="email"
                        placeholder="Email"
                        autoComplete="email"
                        required
                      />
                    </div>
                    <textarea
                      className="contact-textarea"
                      id="contactMessage"
                      name="message"
                      rows={3}
                      placeholder="What are you looking to build or improve..."
                      required
                    />
                    <span className="contact-services-label">
                      I need help with...
                    </span>
                    <div
                      className="contact-service-list"
                      aria-label="Select services"
                    >
                      {SERVICE_TAGS.map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            className="contact-service-tag"
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => toggleTag(tag)}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      className="contact-submit"
                      id="contactSubmit"
                      type="submit"
                      disabled={sending}
                    >
                      {sending ? "Sending..." : "Send my message"}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

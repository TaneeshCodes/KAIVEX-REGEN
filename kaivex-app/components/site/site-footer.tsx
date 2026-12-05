import { ArrowRight } from "lucide-react";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Kaivex footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-brand-lockup" href="#top" aria-label="Kaivex home">
              <span className="footer-logo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/kaivex-icon-trans.png"
                  alt=""
                  width={36}
                  height={36}
                  draggable={false}
                />
              </span>
              <span>KAIVEX</span>
            </a>
            <p className="footer-brand-copy">
              We build thoughtful software for the real world, from AI and
              computer vision to web, mobile, and custom digital products.
            </p>
            <a className="footer-cta" href="#contact">
              Build with us
              <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="footer-links">
            <nav className="footer-column" aria-label="Company links">
              <h2>Company</h2>
              <ul>
                <li>
                  <a href="#top">Home</a>
                </li>
                <li>
                  <a href="#about">About Kaivex</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </nav>
            <nav className="footer-column" aria-label="Services links">
              <h2>What we build</h2>
              <ul>
                <li>
                  <a href="#services">AI &amp; machine learning</a>
                </li>
                <li>
                  <a href="#services">Web &amp; mobile apps</a>
                </li>
                <li>
                  <a href="#services">Computer vision</a>
                </li>
                <li>
                  <a href="#services">Custom software</a>
                </li>
              </ul>
            </nav>
            <nav className="footer-column" aria-label="Project links">
              <h2>Start a project</h2>
              <ul>
                <li>
                  <a href="#contact">Project inquiries</a>
                </li>
                <li>
                  <a href="#contact">Tell us your idea</a>
                </li>
                <li>
                  <a href="#services">Explore solutions</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Kaivex. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

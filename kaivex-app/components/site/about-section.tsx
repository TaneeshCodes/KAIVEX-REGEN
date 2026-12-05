export function AboutSection() {
  return (
    <section className="section about" id="about" data-nav-section="about">
      <div className="wrap about-grid">
        <div>
          <span className="eyebrow" data-reveal>
            About Kaivex
          </span>
          <h2 className="about-title" data-reveal data-delay="80">
            We make complex ideas work in the real world.
          </h2>
          <p className="about-description" data-reveal data-delay="150">
            Kaivex is a software company building thoughtful digital products
            and practical intelligent systems. We work with teams to turn ideas
            into reliable software — from the first prototype to the system
            running in production.
          </p>
        </div>

        <aside
          className="about-card"
          aria-label="Kaivex capabilities"
          data-reveal
          data-delay="120"
        >
          <p className="about-card-label">WHAT WE BUILD</p>
          <p className="about-card-intro">
            Technology shaped around the problem, the people, and the way your
            business works.
          </p>
          <ul className="about-capabilities">
            <li>AI &amp; machine learning</li>
            <li>Web platforms</li>
            <li>Mobile applications</li>
            <li>Computer vision</li>
            <li>Custom software</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process" aria-labelledby="processTitle">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal>
            How we work
          </span>
          <h2
            className="section-title"
            id="processTitle"
            data-reveal
            data-delay="80"
          >
            From concept to product, built through real engineering.
          </h2>
        </div>

        <div className="process-grid">
          <div className="step" data-reveal>
            <span className="step-num">01</span>
            <h3>Discover</h3>
            <p>
              We map the problem, the users, and the constraints before writing
              a line of code.
            </p>
          </div>
          <div className="step" data-reveal data-delay="90">
            <span className="step-num">02</span>
            <h3>Design &amp; build</h3>
            <p>
              Small senior teams ship in tight loops, putting working software
              in your hands early.
            </p>
          </div>
          <div className="step" data-reveal data-delay="180">
            <span className="step-num">03</span>
            <h3>Launch &amp; scale</h3>
            <p>
              We harden, measure, and support the product as it meets real usage
              and grows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

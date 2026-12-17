import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow">
          Senior Full Stack Developer
        </p>
        <h1>
          Hi, I&apos;m
          <br />
          <span>Kyaw Zayar Min.</span>
        </h1>
        <p className="hero-intro">
          I design, build, and deploy robust backend systems, web and mobile
          applications, and RESTful APIs.
        </p>
        <div className="hero-actions">
          <Link className="button button-light" href="/projects">
            Explore my work <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/about">
            A bit about me <span aria-hidden="true">→</span>
          </Link>
          <a className="text-link" href="/cv/Kyaw-Zayar-Min-CV.pdf" download>
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-visual-glow" />
        <div className="hero-orbit hero-orbit-one">
          <span className="hero-orbit-dot" />
        </div>
        <div className="hero-orbit hero-orbit-two">
          <span className="hero-orbit-dot" />
        </div>
        <div className="hero-visual-core">
          <svg
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m17 14-10 10 10 10M31 14l10 10-10 10M28 10l-8 28"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
            />
          </svg>
        </div>
        <span className="hero-tech hero-tech-api">REST API</span>
        <span className="hero-tech hero-tech-web">WEB</span>
        <span className="hero-tech hero-tech-mobile">MOBILE</span>
      </div>
      <div className="hero-bottom">
        <span>Laravel · React · Node.js · Flutter</span>
        <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

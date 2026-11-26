import Image from "next/image";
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
      <div className="hero-art">
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <div className="orbit-core">
          <Image
            alt="Portrait of Kyaw Zayar Min"
            fill
            loading="eager"
            sizes="(max-width: 760px) 120px, 165px"
            src="/images/profile/profile.jpg"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center 44%",
            }}
          />
        </div>
        <div className="orbit-label label-top" aria-hidden="true">
          Design-minded
        </div>
        <div className="orbit-label label-bottom" aria-hidden="true">
          Detail-driven
        </div>
      </div>
      <div className="hero-bottom">
        <span>Laravel · React · Node.js · Flutter</span>
        <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

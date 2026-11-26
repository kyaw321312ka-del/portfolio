import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Kyaw Zayar Min, a Full Stack Developer with more than three years of experience building web applications and business systems.",
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="about-intro">
        <header className="page-heading">
          <p className="eyebrow">About me</p>
          <h1>Building dependable software for real-world needs.</h1>
          <p className="lead">
            I&apos;m Kyaw Zayar Min, a Full Stack Developer with more than three
            years of experience building and maintaining web applications and
            business management systems. I turn business requirements into
            reliable, maintainable software.
          </p>
        </header>
        <div className="about-profile-photo">
          <Image
            alt="Kyaw Zayar Min at the University of Computer Studies, Meiktila"
            sizes="(max-width: 760px) 320px, 310px"
            src="/images/profile/profile1.jpg"
            width={310}
            height={413}
          />
        </div>
      </div>

      <section className="prose-section">
        <h2>Experience and expertise</h2>
        <p>
          My core technologies include PHP, Laravel, JavaScript, Vue.js, React,
          Node.js, and MySQL. I also work with database design, RESTful APIs,
          authentication, third-party integrations, and application security.
        </p>
        <p>
          I use Docker, Nginx, Linux, GitHub Actions, and CI/CD workflows to
          deploy and maintain applications across cloud and VPS environments,
          including DigitalOcean and Namecheap.
        </p>
      </section>

      <section className="prose-section">
        <h2>My approach</h2>
        <p>
          At ITVisionHub Co., Ltd. in Myanmar, I contribute to full-stack
          development, business logic, database optimization, API integrations,
          and deployment workflows. I aim to build software that is secure,
          scalable, maintainable, and aligned with real business requirements.
        </p>
      </section>

      <section className="callout">
        <div>
          <p className="eyebrow">Want to know more?</p>
          <h2>Let&apos;s talk about what you&apos;re building.</h2>
        </div>
        <Link className="button button-light" href="/contact">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}

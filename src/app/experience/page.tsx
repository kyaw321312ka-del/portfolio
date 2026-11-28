import type { Metadata } from "next";
import Image from "next/image";
import { education, experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Senior Full Stack Developer experience at ITVisionHub and Magway Software House.",
};

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">Where I&apos;ve been</p>
        <h1>Experience</h1>
        <p className="lead">
          A few of the teams, roles, and projects that have shaped the way I
          work.
        </p>
      </header>

      <div className="timeline">
        {experience.map((role) => (
          <article className="timeline-item" key={`${role.company}-${role.role}`}>
            <p className="timeline-period">{role.period}</p>
            <div className="timeline-role">
              {role.logo ? (
                <div className="company-logo-wrap">
                  <Image
                    alt={`${role.company} logo`}
                    height={58}
                    sizes="58px"
                    src={role.logo}
                    width={58}
                  />
                </div>
              ) : null}
              <div>
                <h2>{role.role}</h2>
                <p className="timeline-company">
                  {role.company} · {role.arrangement}
                </p>
              </div>
              <ul className="text-list experience-highlights">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="education-section">
        <p className="eyebrow">Education</p>
        <article className="education-card">
          <div className="education-photo">
            <Image
              alt="University of Computer Studies, Meiktila campus"
              fill
              sizes="(max-width: 760px) 100vw, 1200px"
              src="/images/education/ucsmtlaMeiktila.jpg"
            />
          </div>
          <div className="education-details">
            <Image
              alt="University of Computer Studies, Meiktila emblem"
              className="education-logo"
              height={64}
              sizes="64px"
              src="/images/education/ucsmtlaLogo.png"
              width={64}
            />
            <div className="education-copy">
              <h2>{education.qualification}</h2>
              <p className="timeline-company">{education.institution}</p>
            </div>
            <p className="timeline-period">{education.period}</p>
          </div>
        </article>
      </section>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kyaw Zayar Min about a project or opportunity.",
};

export default function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <p className="eyebrow">Have a project in mind?</p>
      <h1>Let&apos;s make something meaningful.</h1>
      <p className="lead">
        I&apos;m always happy to hear about thoughtful projects, collaborations,
        and new opportunities.
      </p>
      <a className="button button-dark" href="mailto:kyaw321312ka@gmail.com">
        kyaw321312ka@gmail.com <span aria-hidden="true">↗</span>
      </a>
      <div className="contact-details">
        <a className="text-link" href="tel:+959751090856">
          +95 9 751 090 856
        </a>
        <a
          className="text-link"
          href="https://www.linkedin.com/in/kyaw-kyaw-72a9a6439"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a
          className="text-link"
          href="https://github.com/kyaw321312ka-del"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <span className="contact-location">North Okkalapa Township, Yangon</span>
      </div>
      <a className="text-link contact-cv" href="/cv/Kyaw-Zayar-Min-CV.pdf" download>
        Download my CV <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

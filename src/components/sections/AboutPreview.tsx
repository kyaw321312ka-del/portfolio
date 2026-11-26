import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="section-shell content-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">A little about me</p>
        <h2>Good work happens when curiosity meets craft.</h2>
      </div>
      <div className="about-preview-copy">
        <p>
          I enjoy working across design and development to make useful things
          feel effortless. My approach is collaborative, considered, and always
          centered on the people using what we create.
        </p>
        <Link className="text-link" href="/about">
          More about me <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

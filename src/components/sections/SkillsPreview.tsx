import Link from "next/link";
import SkillTag from "@/components/ui/SkillTag";
import { skills } from "@/data/skills";

const featuredSkills = skills
  .flatMap((group) =>
    group.items.map((skill) => ({ category: group.category, skill })),
  )
  .slice(0, 8);

export default function SkillsPreview() {
  return (
    <section className="section-shell skills-preview">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">My toolkit</p>
          <h2>Tools for turning ideas into real things.</h2>
        </div>
        <Link className="text-link" href="/skills">
          All skills <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="tag-list">
        {featuredSkills.map(({ category, skill }) => (
          <SkillTag category={category} key={skill} skill={skill} />
        ))}
      </ul>
    </section>
  );
}

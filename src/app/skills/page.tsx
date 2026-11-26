import type { Metadata } from "next";
import SkillTag from "@/components/ui/SkillTag";
import { skills } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Tools and technologies Kyaw Zayar Min uses to create digital products.",
};

export default function SkillsPage() {
  return (
    <div className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">What I work with</p>
        <h1>Skills &amp; tools</h1>
        <p className="lead">
          A practical toolkit for taking ideas from the first sketch to a
          finished product.
        </p>
      </header>

      <div className="skill-groups">
        {skills.map((group) => (
          <section className="skill-group" key={group.category}>
            <h2>{group.category}</h2>
            <ul className="tag-list">
              {group.items.map((skill) => (
                <SkillTag
                  category={group.category}
                  key={skill}
                  skill={skill}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

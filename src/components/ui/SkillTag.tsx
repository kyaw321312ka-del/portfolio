import {
  siAlpinedotjs,
  siAppwrite,
  siApachekafka,
  siAuth0,
  siBootstrap,
  siBruno,
  siCloudflare,
  siComposer,
  siCss,
  siDart,
  siDigitalocean,
  siDotnet,
  siDocker,
  siExpress,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGithubpages,
  siGraphql,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siJquery,
  siLaravel,
  siLinux,
  siLivewire,
  siMongodb,
  siNestjs,
  siNetlify,
  siNamecheap,
  siNginx,
  siNodedotjs,
  siNextdotjs,
  siNpm,
  siPaypal,
  siPhp,
  siPm2,
  siPrisma,
  siPostgresql,
  siPostman,
  siRabbitmq,
  siReact,
  siRedis,
  siSqlite,
  siMysql,
  siStripe,
  siSwagger,
  siTypescript,
  siUbuntu,
  siVite,
  siVercel,
  siVuedotjs,
  siTailwindcss,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { createElement } from "react";
import {
  Cloud,
  Code2,
  Database,
  Languages,
  Layers,
  PanelsTopLeft,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";

const brandIcons: Record<string, SimpleIcon> = {
  "Alpine.js": siAlpinedotjs,
  "ASP.NET Core": siDotnet,
  Appwrite: siAppwrite,
  Bootstrap: siBootstrap,
  Bruno: siBruno,
  "C#": siDotnet,
  "CSS3": siCss,
  Cloudflare: siCloudflare,
  Composer: siComposer,
  Dart: siDart,
  DigitalOcean: siDigitalocean,
  Docker: siDocker,
  "Express.js": siExpress,
  Figma: siFigma,
  Firebase: siFirebase,
  "Firebase Firestore": siFirebase,
  "Firebase Hosting": siFirebase,
  "Firebase Realtime Database": siFirebase,
  Flutter: siFlutter,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Actions": siGithubactions,
  "GitHub Pages": siGithubpages,
  GraphQL: siGraphql,
  HTML5: siHtml5,
  JavaScript: siJavascript,
  JWT: siJsonwebtokens,
  jQuery: siJquery,
  Kafka: siApachekafka,
  Laravel: siLaravel,
  Linux: siLinux,
  Livewire: siLivewire,
  MongoDB: siMongodb,
  Namecheap: siNamecheap,
  NestJS: siNestjs,
  Netlify: siNetlify,
  Nginx: siNginx,
  "Node.js": siNodedotjs,
  "Next.js": siNextdotjs,
  npm: siNpm,
  "OAuth 2.0": siAuth0,
  "PayPal": siPaypal,
  PHP: siPhp,
  PM2: siPm2,
  "Prisma ORM": siPrisma,
  PostgreSQL: siPostgresql,
  Postman: siPostman,
  RabbitMQ: siRabbitmq,
  React: siReact,
  "React Native": siReact,
  Redis: siRedis,
  "REST API": siSwagger,
  SQLite: siSqlite,
  "Tailwind CSS": siTailwindcss,
  TypeScript: siTypescript,
  Ubuntu: siUbuntu,
  Vite: siVite,
  Vercel: siVercel,
  "Vue.js": siVuedotjs,
  MySQL: siMysql,
  Stripe: siStripe,
};

function getCategoryIcon(category: string) {
  switch (category) {
    case "Backend Development":
    case "Backend":
      return Server;
    case "Frontend Development":
    case "Frontend":
      return PanelsTopLeft;
    case "Mobile Development":
    case "Mobile":
      return Smartphone;
    case "Database & Data Management":
    case "Database":
      return Database;
    case "DevOps & Deployment":
    case "Cloud & deployment":
      return Cloud;
    case "Development Tools":
    case "DevOps & tools":
      return Wrench;
    case "Design & Engineering":
    case "Design & engineering":
      return Layers;
    case "API & Integration":
      return Code2;
    case "Languages":
      return Languages;
    default:
      return Code2;
  }
}

type SkillTagProps = {
  skill: string;
  category: string;
};

export default function SkillTag({ skill, category }: SkillTagProps) {
  const brandIcon = brandIcons[skill];

  return (
    <li className="tag skill-tag">
      <span
        className={`skill-tag-icon-wrap${brandIcon ? " skill-tag-icon-wrap-brand" : ""}`}
      >
        {brandIcon ? (
          <svg
            aria-hidden="true"
            className="skill-tag-icon"
            focusable="false"
            style={{
              color: `#${brandIcon.hex}`,
              fill: `#${brandIcon.hex}`,
              width: 16,
              height: 16,
            }}
            viewBox="0 0 24 24"
          >
            <path d={brandIcon.path} />
          </svg>
        ) : (
          createElement(getCategoryIcon(category), {
            "aria-hidden": true,
            className: "skill-tag-icon skill-tag-icon-generic",
            size: 16,
            strokeWidth: 1.8,
          })
        )}
      </span>
      <span>{skill}</span>
    </li>
  );
}

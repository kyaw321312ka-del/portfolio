export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  role?: string;
  summary: string;
  description: string;
  stack: string[];
  featured: boolean;
  number: string;
  theme: "citrus" | "violet" | "ocean";
};

export const projects: Project[] = [
  {
    slug: "campus-food-ordering",
    title: "Campus Food Ordering System",
    category: "Web application",
    summary:
      "QuickBite streamlines canteen orders and helps students track their food.",
    description:
      "A food-ordering app designed for college canteens to reduce queues and make order progress easier to follow. It includes role-based access, payment recording, refunds, notifications, and order management.",
    stack: [
      "PHP 8+",
      "MySQL",
      "JavaScript",
      "Google OAuth 2.0",
      "Google reCAPTCHA",
      "Ratchet WebSocket",
      "DomPDF",
    ],
    featured: true,
    number: "01",
    theme: "citrus",
  },
  {
    slug: "training-management-system",
    title: "Training Management System",
    category: "Management platform",
    summary:
      "A platform for managing training, attendance, payroll, and finances.",
    description:
      "A training management system that brings training operations, attendance, payroll, and financial management together, with containerized deployment and a CI/CD workflow.",
    stack: [
      "Laravel 11",
      "PHP 8.2+",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "MySQL 8",
      "Docker",
      "Nginx",
      "Stripe",
      "PayPal",
    ],
    featured: true,
    number: "02",
    theme: "violet",
  },
  {
    slug: "nyx-tournament",
    title: "NYX Tournament",
    category: "Tournament management",
    summary:
      "A badminton tournament platform for registration, payments, and match progression.",
    description:
      "A badminton tournament management platform with tournament and category management, player registration and payment review, bracket workflows, match results, and rankings.",
    stack: ["React", "Vite", "React Router", "Material UI", "Tailwind CSS"],
    featured: true,
    number: "03",
    theme: "ocean",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

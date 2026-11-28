export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  role?: string;
  image?: string;
  summary: string;
  description: string;
  highlights?: string[];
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
    image: "/images/projects/nyx-tournament.png",
    summary:
      "A badminton tournament platform for registration, payments, and match progression.",
    description:
      "A badminton tournament management platform with tournament and category management, player registration and payment review, bracket workflows, match results, and rankings.",
    stack: ["React", "Vite", "React Router", "Material UI", "Tailwind CSS"],
    featured: true,
    number: "03",
    theme: "ocean",
  },
  {
    slug: "nyx-admin-dashboard",
    title: "NYX Admin Dashboard",
    category: "Admin dashboard",
    role: "Frontend Developer",
    summary:
      "A modular React administration platform for POS, training, rentals, canteen, and related business operations.",
    description:
      "The NYX Admin Dashboard is a browser-based administration application for managing point-of-sale and class-related operations. Built with React and Vite, it provides centralized interfaces for POS activities, training programs, rental bookings, canteen operations, and related business workflows. The application uses a feature-based modular architecture to separate business features, configuration, shared components, hooks, and API services.",
    highlights: [
      "Authentication supports POS and academic login flows, guest routes, protected routes, and route guards.",
      "POS management includes orders, categories, products, customers, inventory, reports, and settings.",
      "Training management covers courses, students, bookings, venues, overview, and settings.",
      "Rental management provides overviews, walk-in court booking, and booking lists.",
      "Canteen management includes menu and order screens for food service operations.",
      "React Router organizes page composition around individual feature modules.",
      "Authentication, POS, training, rentals, canteen, and tournament features remain separated in dedicated modules.",
      "Shared components, hooks, utilities, and API services enable reusable functionality.",
      "Separate main and payment API clients handle environment-based request configuration.",
      "Feature-specific hooks and API services separate UI state management from backend request handling.",
      "GitHub Actions automates dependency installation, production builds, and deployment to a Linux VPS.",
      "SSH and rsync transfer build files to the VPS, with Nginx used to serve the application.",
      "ESLint and automated tests support code quality and API URL configuration validation.",
    ],
    stack: [
      "React",
      "JavaScript",
      "Vite",
      "React Router",
      "REST APIs",
      "CSS",
      "Node.js",
      "npm",
      "GitHub Actions",
      "Linux",
      "SSH",
      "rsync",
      "Nginx",
    ],
    featured: true,
    number: "04",
    theme: "violet",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}


import { Code } from "lucide-react";
import { modernColors } from "./education";

export interface ProjectData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  github?: string;
  live?: string;
  category: string;
  period: string;
  features: string[];
  color: string;
  icon: any;
  status: "Completed" | "Ongoing";
  complexity: "Beginner" | "Intermediate" | "Advanced";
}

export const realProjects: ProjectData[] = [
  {
    id: 1,
    title: "ViharVista – Travel Explorer",
    subtitle: "Modern Travel Planning Web Application",
    description:
      "A responsive travel exploration platform that enables users to discover destinations, plan itineraries, and visualize routes using interactive maps.",
    longDescription:
      "ViharVista is a modern travel planning web application designed to help users explore destinations, create dynamic itineraries, and discover curated travel experiences. The application features destination browsing, interactive maps with route visualization, and personalized recommendations for attractions and activities. Built using React with a modular component architecture, the project emphasizes performance, clean UI/UX, responsive design, and seamless API integration using context-based state management.",
    image: "/ViharVista.webp",
    technologies: [
      "React",
      "JavaScript",
      "Context API",
      "HTML",
      "CSS",
      "REST APIs",
      "Map & Location Services",
    ],
    github: process.env.NEXT_PUBLIC_GITHUB + "/viharvista",
    live: "https://viharvista.netlify.app/",
    category: "Frontend Development",
    period: "2025",
    features: [
      "Destination Browsing",
      "Dynamic Itinerary Planning",
      "Interactive Maps & Routes",
      "Responsive UI Design",
      "Reusable Component Architecture",
    ],
    color: modernColors.accent,
    icon: Code,
    status: "Inprogress",
    complexity: "Intermediate",
  },
  {
    id: 2,
    title: process.env.NEXT_PUBLIC_SITE_NAME || "Portfolio Website",
    subtitle: "Personal Portfolio with 3D elements",
    description:
      "My personal portfolio website to showcase my skills and projects, built with Next.js and Framer Motion for smooth animations.",
    longDescription:
      "This portfolio is a testament to modern web development practices, featuring a clean design, responsive layout, and interactive 3D elements to create a memorable user experience. It's deployed on Vercel for optimal performance and availability.",
    image: "/portfolio.webp",
    technologies: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    github: process.env.NEXT_PUBLIC_GITHUB + "/Personal-Portfolio",
    live: "https://manish-personalportfolio.netlify.app/",
    category: "Web Development",
    period: "July 2024 - Present",
    features: [
      "3D Carousel",
      "Smooth Animations",
      "Responsive Design",
      "Contact Form",
    ],
    color: modernColors.secondary,
    icon: Code,
    status: "Completed",
    complexity: "Intermediate",
  },
  {
    id: 3,
    title: "Scholarship Management Platform",
    subtitle: "Role-Based Full-Stack Web Application",
    description:
      "A full-stack platform designed to manage scholarship discovery, applications, and administration with secure role-based access.",
    longDescription:
      "Designed and developed a Scholarship Management Platform to streamline the process of discovering, applying for, and administering scholarship programs. The platform supports role-based access for users and administrators, enabling secure application submission, status tracking, and feedback management. Administrators can perform complete CRUD operations, review applications, and manage scholarship workflows. The backend follows RESTful architecture using ASP.NET Core and .NET Web API, with Entity Framework for database interactions and MySQL for persistent storage. Swagger was integrated for API documentation and testing, and the frontend was built using Angular for a modular and scalable user experience.",
    image: "/scholarship.webp",
    technologies: [
      "ASP.NET Core",
      ".NET Web API",
      "C#",
      "Angular",
      "Entity Framework",
      "MySQL",
      "Swagger",
      "REST APIs",
    ],
    github: process.env.NEXT_PUBLIC_GITHUB + "/scholarship-management",
    category: "Full Stack Development",
    period: "2024 – 2025",
    features: [
      "Role-Based Authentication",
      "Scholarship Application Workflow",
      "Admin Dashboard & CRUD Operations",
      "Secure API Design",
      "RESTful Architecture",
    ],
    color: modernColors.secondary,
    icon: Code,
    status: "Completed",
    complexity: "Advanced",
  },
  {
    id: 4,
    title: "Diet Planner API",
    subtitle: "Backend REST API for Nutrition Planning",
    description:
      "A RESTful API that supports personalized diet planning, user profiles, and secure data management.",
    longDescription:
      "Developed a Diet Planner REST API using Flask to enable customizable meal plans and nutrition tracking. The API supports user authentication, profile management, and structured data storage using PostgreSQL and SQLAlchemy ORM. Environment-based configuration was used to manage sensitive credentials securely. Postman was utilized extensively for testing and validating API endpoints. The project was developed collaboratively using Git and branch-based workflows.",
    image: "/diet-planner.webp",
    technologies: [
      "Python",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
      "REST APIs",
      "Postman",
      "Git",
    ],
    github: process.env.NEXT_PUBLIC_GITHUB + "/diet-planner-api",
    category: "Backend Development",
    period: "2023",
    features: [
      "User Authentication",
      "Meal Plan Management",
      "RESTful API Design",
      "Secure Environment Configuration",
      "API Testing with Postman",
    ],
    color: modernColors.success,
    icon: Code,
    status: "Completed",
    complexity: "Intermediate",
  },
  {
    id: 5,
    title: "Currency Converter",
    subtitle: "Real-Time Currency Conversion Web App",
    description:
      "A lightweight React application for converting currencies using real-time exchange rates.",
    longDescription:
      "Built a responsive currency converter web application using React and Vite that allows users to convert values between multiple currencies in real time. The application integrates external APIs to fetch live exchange rates and dynamically updates conversions based on user input. The project focuses on clean UI, efficient state handling, and smooth user interactions.",
    image: "/currency-converter.webp",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "External APIs",
    ],
    github: process.env.NEXT_PUBLIC_GITHUB + "/currency-converter",
    category: "Frontend Development",
    period: "2025",
    features: [
      "Real-Time Currency Conversion",
      "API Integration",
      "Responsive UI",
      "Clean State Management",
    ],
    color: modernColors.warning,
    icon: Code,
    status: "Completed",
    complexity: "Beginner",
  },
];

// import { Code, Cpu, Users } from "lucide-react";
// import { modernColors } from "./education";

// export interface ExperienceData {
//   id: number;
//   title: string;
//   company: string;
//   location: string;
//   duration: string;
//   description: string;
//   technologies: string[];
//   color: string;
//   icon: any;
// }

// export const experienceData: ExperienceData[] = [
//   {
//     id: 1,
//     title: "Software Engineer",
//     company: "Confidential",
//     location: "Bengaluru, India (Remote)",
//     duration: "Dec 2024 - Present",
//     description:
//       "Trained and worked on enterprise applications using .NET Core, Angular, and Microsoft SQL Server. Key contributions included designing RESTful APIs in C#, building responsive UIs with Angular and RxJS, developing complex T‑SQL stored procedures, and integrating authentication and role‑based security within Agile sprints.",
//     technologies: [
//       ".NET Core",
//       "Angular",
//       "RxJS",
//       "C#",
//       "MS SQL Server",
//       "T-SQL",
//       "Agile",
//     ],
//     color: modernColors.accent,
//     icon: Code,
//   },
//   {
//     id: 2,
//     title: "Remote AI Model Training Expert",
//     company: "Outlier.ai",
//     location: "Remote",
//     duration: "Oct 2024 - Dec 2024",
//     description:
//       "Collaborated remotely with an AI solutions provider to enhance model performance and accuracy. Responsibilities included curating and labeling datasets, designing evaluation criteria, conducting systematic error analysis, and providing actionable feedback to data scientists to refine training pipelines.",
//     technologies: [
//       "AI/ML",
//       "Data Curation",
//       "Data Labeling",
//       "Error Analysis",
//       "Python",
//       "Feedback Loop",
//     ],
//     color: modernColors.secondary,
//     icon: Cpu,
//   },
//   {
//     id: 3,
//     title: "Freelance Full-Stack Developer",
//     company: "Self-Employed",
//     location: "Remote",
//     duration: "Jan 2025 - Present",
//     description:
//       "Partnered with diverse clients to architect and deliver custom web solutions—ranging from e‑commerce platforms to interactive dashboards—using React or Angular on the front end, Node.js/Express with MySQL on the back end, and AWS (S3, CloudFront) for secure asset delivery. Implemented JWT‑based authentication, optimized image pipelines via presigned URLs, and maintained clear documentation and on‑time delivery.",
//     technologies: [
//       "React",
//       "Angular",
//       "Node.js",
//       "Express",
//       "MySQL",
//       "AWS S3",
//       "JWT",
//       "Full-Stack",
//     ],
//     color: modernColors.success,
//     icon: Users,
//   },
// ];
import { Code, Cpu, Users } from "lucide-react";
import { modernColors } from "./education";

export interface ExperienceData {
  id: number;
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  technologies: string[];
  color: string;
  icon: any;
}

export const experienceData: ExperienceData[] = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Confidential",
    location: "Bengaluru, India",
    duration: "2024 – Present",
    description:
      "Working as a Software Engineer on enterprise-scale web applications, contributing across frontend, backend, and operational support functions. Responsibilities include developing and maintaining responsive user interfaces, building secure RESTful APIs, integrating frontend and backend components, and supporting applications in production environments. Actively involved in incident analysis, bug fixing, performance optimization, and collaboration with cross-functional teams to ensure system stability, reliability, and timely feature delivery within an Agile framework.",
    technologies: [
      "ASP.NET Core",
      ".NET Web API",
      "C#",
      "React",
      "Angular",
      "JavaScript",
      "TypeScript",
      "Entity Framework",
      "MySQL",
      "REST APIs",
      "Production Support",
      "Agile",
    ],
    color: modernColors.accent,
    icon: Code,
  },
  {
    id: 2,
    title: "Software Engineering Trainee",
    company: "Confidential",
    location: "Bengaluru, India",
    duration: "2023 – 2024",
    description:
      "Began my professional journey as a Software Engineering Trainee, gaining hands-on exposure to enterprise application development and operational workflows. Worked under the guidance of senior engineers to implement features, resolve defects, and understand end-to-end application architecture. This role helped strengthen my foundation in full-stack development, version control practices, debugging, and production support processes.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Angular",
      "ASP.NET Core",
      "Git",
      "SQL",
      "Debugging",
      "Version Control",
    ],
    color: modernColors.secondary,
    icon: Users,
  },
  {
    id: 3,
    title: "Freelance Full-Stack Developer",
    company: "Independent",
    location: "Remote",
    duration: "2023 – Present",
    description:
      "Working independently as a freelance full-stack developer, designing and delivering custom web solutions for small businesses and individual clients. Responsibilities include gathering requirements, developing responsive frontend interfaces, implementing backend APIs, managing databases, and ensuring secure authentication and authorization. Focused on clean architecture, maintainable code, and timely delivery, while maintaining clear communication throughout the development lifecycle.",
    technologies: [
      "React",
      "Angular",
      "ASP.NET Core",
      ".NET Web API",
      "C#","Python",
      "Node.js",
      "MySQL",
      "REST APIs",
      "Authentication & Authorization",
      "Git",
    ],
    color: modernColors.success,
    icon: Cpu,
  },
];

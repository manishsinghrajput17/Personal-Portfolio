export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Angular",
      "Framer Motion",
      "Tailwind CSS",
      "Next.js",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    skills: [
      "ASP.NET Core",
      ".NET Web API",
      "Entity Framework",
      "RESTful APIs",
      "Node.js",
    ],
  },
  {
    category: "Databases",
    skills: [
      "MySQL",
      "SQL",
      "Relational Database Design",
      "Database Migrations",
    ],
  },
  {
    category: "Languages",
    skills: [
      "C++",
      "C#",
      "JavaScript",
      "TypeScript",
      "C",
      "Python",
    ],
  },
  {
    category: "Tools & Practices",
    skills: [
      "Git",
      "Agile Methodology",
      "Supabase",
      "Swagger",
      "Postman",
      "API Integration",
      "Visual Studio",
      "Authentication & Authorization",
      "Role-Based Access Control (RBAC)",
      "Debugging & Testing",
    ],
  },
];

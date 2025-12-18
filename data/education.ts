import { GraduationCap } from "lucide-react";

export interface EducationData {
  id: number;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
  grade: string;
  specialization: string;
  achievements: string[];
  coursework: string[];
  projects: string[];
  color: string;
  icon: any;
}

export interface CertificationData {
  id: number;
  title: string;
  issuer: string;
  date: string;
  status: "Completed" | "In Progress";
  color: string;
}

export const modernColors = {
  background: "#0A0A0F",
  surface: "#1A1A2E",
  primary: "#16213E",
  accent: "#00D4FF",
  secondary: "#8B5CF6",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  text: "#E2E8F0",
  muted: "#64748B",
};

export const educationData: EducationData[] = [
  {
    id: 1,
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Haldia Institute of Technology",
    location: "West Bengal, India",
    duration: "2020 - 2024",
    gpa: "8.54/10.0",
    grade: "First Class with Distinction",
    specialization: "Computer Science & Engineering",
    achievements: [
      "Volunteer for Tech Fest and Cultural Events",
      "Active Member of Team NEEDS",
      "Member of Computer Society of India (CSI)",
      "Active participation in coding competitions",
      "Departmental Cricket Team Player"
    ],
    coursework: [
      "Software Engineering",
      "Web Technologies",
      "Operating Systems",
      "Computer Networks",
      "Programming Fundamentals (C, C++, Python)",
      "Data Structures & Algorithms",
      "Machine Learning & AI",
      "Database Management Systems",
      "Cloud Computing",
      "Research Methodology",
    ],
    projects: [
      "Basic E-commerce Website",
      "Library Management System",
      "Android Smart Ticketing System using RFID",
      "To Do List Application",
    ],
    color: modernColors.accent,
    icon: GraduationCap,
  },
  // {
  //   id: 2,
  //   degree: "Bachelor of Computer Applications (BCA)",
  //   institution: "Previous Institution",
  //   location: "India",
  //   duration: "2019 - 2022",
  //   gpa: "7.0/10.0",
  //   grade: "First Class",
  //   specialization: "Computer Science & Programming",
  //   achievements: [
  //     "Consistent Academic Performance",
  //     "Programming Competition Participant",
  //     "Volunteer for Tech Events",
  //   ],
  //   coursework: [
  //     "Programming Fundamentals (C, Java, Python)",
  //     "Data Structures & Algorithms",
  //     "Database Systems",
  //     "Computer Networks",
  //     "Operating Systems",
  //     "Software Development",
  //   ],
  //   projects: [
  //     "Library Management System",
  //     "Student Information System",
  //     "Basic E-commerce Website",
  //   ],
  //   color: modernColors.success,
  //   icon: GraduationCap,
  // },
];

export const certifications: CertificationData[] = [
  {
    id: 1,
    title: "Accenture Data Analytics and Visualization",
    issuer: "Forage",
    date: "2024",
    status: "Completed",
    color: modernColors.warning,
  },
  {
    id: 2,
    title: "Winter Industrial Training Program on Python & SQL",
    issuer: "mywbut",
    date: "2024",
    status: "Completed",
    color: modernColors.secondary,
  },
    {
    id: 3,
    title: "Programming using C++",
    issuer: "Infosys Springboard",
    date: "2024",
    status: "Completed",
    color: modernColors.accent,
  },
];

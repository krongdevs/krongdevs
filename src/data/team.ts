export interface TeamMember {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio: string;
  location?: string;
  avatarUrl?: string;
  githubUrl: string;
  focusAreas: string[];
}

/**
 * Add Nokor Labs maintainers and core contributors here.
 * The Team section grid adapts automatically as new members are added.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "whospiko",
    name: "Heng Kakada",
    handle: "whospiko",
    role: "Founder · Full-Stack & DevOps Engineer",
    bio: "Full-stack engineer, DevOps engineering & solution consultant building open-source infrastructure and developer communities.",
    location: "Cambodia",
    avatarUrl: "/team/whospiko.jpg",
    githubUrl: "https://github.com/whospiko",
    focusAreas: ["Full-Stack", "DevOps", "IAM & Security", "CI/CD"],
  },
];

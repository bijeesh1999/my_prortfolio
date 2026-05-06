export interface SubProject {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    image?: string; // Optional image for sub-project
}

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    color: string;
    subProjects: SubProject[];
}

export const projects: Project[] = [
    {
        id: "communa",
        title: "Communa",
        category: "Educational Platform",
        description: "A comprehensive suite of e-commerce tools including main store, admin dashboard, and analytics.",
        color: "from-blue-500 to-cyan-500",
        subProjects: [
            {
                id: "Engage",
                title: "Engage",
                description: "Next.js based Admin portal.",
                techStack: ["React", "Next.js", "Stripe", "Razerpay", "Mui", "Redux", "Node.js"]
            },
            {
                id: "Empower",
                title: "Empower",
                description: "Next.js based Admin Pannel for Educational topics.",
                techStack: ["React", "Next.js", "Redux", "Node.js", "Mui"]
            },

        ]
    },
    {
        id: "HandySquad",
        title: "HandySquad",
        category: "Cleaning Service Project",
        description: "A collection of interactive design tools and creative platform for Cleaning Service.",
        color: "from-purple-500 to-pink-500",
        subProjects: [
            {
                id: "CRM",
                title: "CRM",
                description: "Customer Relation Management interface for manage leads and services.",
                techStack: ["React js", "Next js", "mui", "Redux", "Node.js", "Zoho Bigin"]
            },
            {
                id: "CSM",
                title: "CSM",
                description: "Admin Pannel for create Services offers etc...",
                techStack: ["React js", "Next js", "mui", "Redux", "Node.js", "Express"]
            },
            {
                id: "HRMS",
                title: "HRMS",
                description: "Admin Employee platform for task Assigner.",
                techStack: ["React js", "Next js", "mui", "Redux", "Node.js", "Express"]
            }
        ]
    }
];

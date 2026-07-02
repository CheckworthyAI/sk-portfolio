export type Role = {
  title: string
  note?: string
  start: string
  end?: string
  description?: string
}

export type Experience = {
  company: string
  short: string
  roles: Role[]
  href?: string
}

export type Education = {
  school: string
  degree: string
  location: string
  date: string
}

export type Project = {
  year: string
  title: string
  source: string
  href?: string
}

export type TechnologyGroup = {
  title: string
  items: string[]
}

export type SocialLink = {
  label: string
  href: string
}

export const profile = {
  name: "Siddhartha Kosuri",
  tagline: "Engineer building cool projects",
  location: "Boca Raton, FL",
  email: "siddharthakosuri1@gmail.com",
  phone: "+1 (561) 726-9812",
  linkedin: "https://www.linkedin.com/in/siddharthavsk/",
  pdf: "/Siddhartha.pdf",
}

export const latest: Experience[] = [
  {
    company: "Aimploy",
    short: "AI",
    href: "https://agent-market-seven.vercel.app/dashboard/agent-aim",
    roles: [
      {
        title: "Co-founder & CEO",
        start: "Dec 2025",
        end: "May 2026",
        description:
          "Built Aimploy as a career network platform and grew it to 130 users within the first month. Shipped an AI agent that helps people discover job opportunities, connect with others, and receive structured recommendations from embedded resumes and job posts using RAG and LLM workflows.",
      },
    ],
  },
  {
    company: "Scale Agentic AI",
    short: "SA",
    roles: [
      {
        title: "Product Manager",
        start: "Jul 2025",
        end: "Nov 2025",
        description:
          "Led development of Scout, a GTM AI agent that tracks signals and helps outreach teams scale. Drove ICP alignment by turning customer feedback into product improvements while working across product, engineering, and design in a fast-moving team.",
      },
    ],
  },
  {
    company: "Checkworthy AI",
    short: "CW",
    roles: [
      {
        title: "Founder",
        start: "May 2024",
        end: "Jul 2025",
        description:
          "Built real-time LLM and agent evaluation workflows focused on factuality, reliability, and regression testing. Defined product requirements for scalable eval pipelines and led product direction, team operations, and early-stage execution for a 9-person team tackling misinformation and ungrounded outputs.",
      },
    ],
  },
]

export const earlier: Experience[] = [
  {
    company: "Scale Growth AI",
    short: "SG",
    roles: [
      {
        title: "Product Led Growth Intern",
        start: "Apr 2025",
        end: "Jun 2025",
        description:
          "Designed the website for a GTM agent and co-designed a product dashboard focused on short-term gains. Drafted a sales playbook connecting customer pain points to features and worked directly with users to gather feedback and improve usability.",
      },
    ],
  },
  {
    company: "Florida Atlantic University",
    short: "FAU",
    roles: [
      {
        title: "Graduate Teaching Assistant",
        start: "Aug 2023",
        end: "Dec 2024",
        description:
          "Mentored undergraduate students in Python programming, electronics, and computer logic design. Evaluated assignments and supported professors across research and course work.",
      },
    ],
  },
  {
    company: "Infosys Limited",
    short: "INF",
    roles: [
      {
        title: "Systems Engineer",
        start: "Mar 2022",
        end: "May 2023",
        description:
          "Trained in Python and Salesforce administration and development, then worked across projects building Lightning applications. Led teams building software applications on the Salesforce platform.",
      },
    ],
  },
]

export const technologies: TechnologyGroup[] = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Web Development",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "REST APIs",
      "Responsive UI",
      "Dashboard Design",
      "Website Architecture",
      "Vercel",
    ],
  },
  {
    title: "AI",
    items: [
      "OpenAI API",
      "RAG",
      "Embeddings",
      "Prompt Engineering",
      "LLM Evaluation",
      "Multi-agent Orchestration",
      "Google ADK",
      "A2A",
      "A2UI",
      "Codex",
      "Claude Code",
    ],
  },
  {
    title: "Product And GTM",
    items: [
      "Product Management",
      "GTM Strategy",
      "ICP Alignment",
      "Customer Research",
      "UX Collaboration",
      "Sales Playbooks",
      "Growth Experiments",
    ],
  },
  {
    title: "Tools And Platforms",
    items: ["Git", "GitHub", "Salesforce", "Lightning Apps", "Figma", "Agent Workflows"],
  },
]

export const education: Education[] = [
  {
    school: "Florida Atlantic University",
    degree: "Master of Science in Information Technology Management, Minor in Data Science",
    location: "Boca Raton, FL, United States",
    date: "Dec 2024",
  },
  {
    school: "JNTUH",
    degree: "Bachelor of Technology in Electronics and Communications",
    location: "Hyderabad, Telangana, India",
    date: "Aug 2021",
  },
]

export const projects: Project[] = [
  {
    year: "2026",
    title: "Agent Market",
    source: "Multi-agent orchestration with Google ADK, A2A, and A2UI protocols",
    href: "https://agent-market-seven.vercel.app/dashboard/agent-aim",
  },
  {
    year: "2025",
    title: "Game Specter",
    source: "2D game generation with prompts, Freestyle, and the OpenAI API",
    href: "https://www.gamespecter.com/",
  },
  {
    year: "2025",
    title: "AI Employee",
    source: "Agentmail and Dedalus MCP workflows for AI employees",
  },
  {
    year: "2025",
    title: "Checkworthy AI",
    source: "GitHub organization and code for agent and LLM evaluation workflows",
    href: "https://github.com/CheckworthyAI",
  },
]

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: "https://github.com/CheckworthyAI" },
]

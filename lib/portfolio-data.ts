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
        title: "Co-founder",
        start: "Dec 2025",
        end: "May 2026",
        description:
          "Founded and built an AI-powered career networking platform, onboarding 130+ users within the first month. Developed and deployed an AI agent that automates job discovery, networking, and personalized career recommendations. Implemented RAG pipelines to embed resumes and job postings, enabling LLM-powered structured recommendations with improved relevance. Integrated multiple AI workflows and continuously refined product features based on user feedback and usage patterns while supporting users throughout platform rollout.",
      },
    ],
  },
  {
    company: "Scale Agentic AI",
    short: "SA",
    roles: [
      {
        title: "Software Engineer & Product Manager",
        start: "July 2025",
        end: "Nov 2025",
        description:
          "Led development of Scout, a GTM AI agent that automates prospect research and sales signal tracking for outreach teams. Gathered customer feedback, identified operational pain points, and translated insights into product improvements and automation features. Worked closely with engineering, design, and business teams to configure, test, and launch AI-powered capabilities. Helped streamline internal workflows through AI-driven automation and iterative product enhancements while documenting feature requirements and collaborating on implementation strategies to improve adoption.",
      },
    ],
  },
  {
    company: "Scale Growth AI",
    short: "SG",
    roles: [
      {
        title: "Product Led Growth",
        start: "April 2025",
        end: "June 2025",
        description:
          "Designed website for GTM agent. Contributed to product UX by co-designing a dashboard for the product, focusing on short term gains. Designed and maintained the company website and co-designed a product dashboard to improve customer experience. Created sales documentation and implementation guides that aligned customer pain points with product capabilities. Collected user feedback, identified usability issues, and collaborated with product and engineering teams to improve workflows while supporting product rollout by testing features and recommending usability improvements.",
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
        end: "April 2025",
        description:
          "Built AI evaluation workflows to measure LLM factuality, reliability, and regression performance for production AI systems. Designed scalable evaluation pipelines and automation processes for testing AI applications. Led a 9-member cross-functional team, coordinating product planning, implementation, and execution. Identified workflow inefficiencies and developed AI-assisted solutions that improved evaluation consistency and operational efficiency while working closely with stakeholders to prioritize features, document requirements, and iterate based on real-world feedback.",
      },
    ],
  },
]

export const earlier: Experience[] = [
  {
    company: "Florida Atlantic University",
    short: "FAU",
    roles: [
      {
        title: "Graduate Teaching Assistant",
        start: "Aug 2023",
        end: "Dec 2024",
        description:
          "Mentored undergraduate students in Python programming, electronics, computer logic design, and introductory AI programming concepts. Created instructional materials, documented technical concepts, and guided students in applying Python to AI and automation-related assignments. Evaluated assignments, provided technical support during labs, and assisted faculty with research, coursework, and AI-related programming activities.",
      },
    ],
  },
  {
    company: "Infosys Limited",
    short: "INF",
    roles: [
      {
        title: "Systems Engineer",
        start: "March 2022",
        end: "May 2023",
        description:
          "Trained in Python, Salesforce administration, and development, then worked across projects building Lightning applications. Built and customized Salesforce Lightning applications while supporting enterprise software implementation projects. Configured Salesforce solutions, collaborated with cross-functional teams to deliver business applications, and assisted with system troubleshooting, user support, and process improvements.",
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
      "Customer Research",
      "UX Collaboration",
      "Growth Experiments",
    ],
  },
  {
    title: "Tools And Platforms",
    items: ["Git", "GitHub", "n8n", "Figma", "Agent Workflows"],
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
    href: "https://github.com/CheckworthyAI/AIMPLOY",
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

export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export type Education = {
  degree: string;
  major: string;
  university: string;
  period: string;
};

export type ProjectCard = {
  title: string;
  subtitle: string;
  image: string;
};

export const resumeData = {
  name: "뿡빵",
  role: "Marketing Director",
  company: "Digital Healthcare Startup",
  email: "vvloeau@gmail.com",
  summary:
    "Marketing Director who combines strategy, creativity, and technology to grow healthcare brands people actually trust. I lead integrated, data-driven campaigns-from performance and CRM to content and launch-and partner closely with product and leadership to turn insight into acquisition, conversion, and retention. Curious, collaborative, and comfortable in fast-moving teams; I care about measurable impact as much as strong storytelling.",
  experience: [
    {
      role: "Marketing Director",
      company: "Digital Healthcare Startup",
      period: "[YYYY.MM] - Present",
      bullets: [
        "Own end-to-end marketing strategy, budget, and channel mix (performance, CRM, content, social) aligned to business goals.",
        "Define brand positioning and go-to-market for product launches; coordinate with product, business, and executive stakeholders.",
        "Run acquisition and lifecycle programs: optimized paid spend, onboarding flows, and customer communications.",
        "Use analytics (behavior, funnel, campaign ROI) to improve conversion, retention, and cost per acquisition.",
        "Outcomes: [XX]% lift in acquisition; [XX]% conversion improvement; launch campaigns driving [XX] new users; [XX]% retention gain and [XX]% lower CPA on growth initiative; [XX]% traffic, [XX] media mentions, and [XX]% social audience growth on brand campaign.",
      ],
    },
  ] as Experience[],
  skills: {
    marketing: [
      "Growth",
      "Performance",
      "Brand",
      "Product marketing",
      "CRM & retention",
      "Content",
    ],
    analyticsAndTools: [
      "Google Analytics",
      "Google Ads",
      "Meta Ads",
      "HubSpot",
      "Salesforce",
      "Mixpanel",
      "Tableau",
    ],
    leadership: [
      "Team management",
      "Cross-functional collaboration",
      "Strategic planning",
      "Budget ownership",
    ],
  },
  education: [
    {
      degree: "M.A.",
      major: "[Major]",
      university: "[University Name]",
      period: "[YYYY.MM]",
    },
    {
      degree: "B.A.",
      major: "[Major]",
      university: "[University Name]",
      period: "[YYYY.MM]",
    },
  ] as Education[],
  certifications: ["Google Analytics", "Google Ads", "HubSpot Inbound Marketing"],
  languages: ["Korean (native)", "English (professional working proficiency)"],
  projects: [
    {
      title: "Brand Visual Archive",
      subtitle: "Creative direction and campaign snapshots",
      image: "/assets/portfolio-grid-a.jpg",
    },
    {
      title: "Portfolio Editorial Layout",
      subtitle: "Long-form case study presentation concept",
      image: "/assets/portfolio-grid-b.jpg",
    },
  ] as ProjectCard[],
};

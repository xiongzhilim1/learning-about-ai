export interface SectionConfig {
  slug: string;
  label: string;
  description: string;
  icon: string;
  status: "active" | "coming-soon";
}

export interface DomainConfig {
  slug: string;
  label: string;
  icon: string;
  sections: SectionConfig[];
}

export const domains: DomainConfig[] = [
  {
    slug: "ai",
    label: "Courses",
    icon: "Brain",
    sections: [
      {
        slug: "prompt-engineering",
        label: "Prompt Engineering",
        description: "Write prompts that work, using five core techniques.",
        icon: "MessageSquare",
        status: "active",
      },
      {
        slug: "context-engineering",
        label: "Context Engineering",
        description: "The craft of curating what a model sees on each turn: tokens, retrieval and memory.",
        icon: "Compass",
        status: "active",
      },
      {
        slug: "harness-engineering",
        label: "Harness Engineering",
        description: "Engineering the system around the model: its loop, tools, hooks and state.",
        icon: "Network",
        status: "active",
      },
    ],
  },
];

export function getDomain(slug: string) {
  return domains.find((d) => d.slug === slug);
}

export function getSection(domainSlug: string, sectionSlug: string) {
  return getDomain(domainSlug)?.sections.find((s) => s.slug === sectionSlug);
}

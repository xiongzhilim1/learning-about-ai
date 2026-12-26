import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Link, useLocation } from "wouter";
import { getSection } from "@/lib/siteConfig";
import { Crumbs } from "./CourseKit";

export type CourseTab = { href: string; label: string };

/** Tab names are shared wherever the courses share a concept (review priority 4). */
export const courseTabs: Record<string, CourseTab[]> = {
  "prompt-engineering": [
    { href: "/", label: "Overview" },
    { href: "/tenets", label: "Techniques" },
    { href: "/modules", label: "Modules" },
    { href: "/exercises", label: "Exercises" },
    { href: "/levels", label: "Levels" },
    { href: "/resources", label: "Resources" },
  ],
  "context-engineering": [
    { href: "/", label: "Overview" },
    { href: "/mental-model", label: "Mental model" },
    { href: "/approaches", label: "Approaches" },
    { href: "/tenets", label: "Tenets" },
    { href: "/selector", label: "Selector" },
    { href: "/visualizer", label: "Visualizer" },
    { href: "/recipes", label: "Recipes" },
    { href: "/case-studies", label: "Case studies" },
    { href: "/checklist", label: "Checklist" },
    { href: "/sources", label: "Resources" },
  ],
  "harness-engineering": [
    { href: "/", label: "Overview" },
    { href: "/mental-model", label: "Mental model" },
    { href: "/tenets", label: "Tenets" },
    { href: "/modules", label: "Modules" },
    { href: "/exercises", label: "Exercises" },
    { href: "/levels", label: "Levels" },
    { href: "/resources", label: "Resources" },
  ],
};

/** The one layout all three courses share: breadcrumb, course tabs, then the page. Sits inside the Atlas shell. */
export default function CourseLayout({ slug, moduleLabel, children }: { slug: string; moduleLabel?: (id: string) => string; children: ReactNode }) {
  const [location] = useLocation();
  const title = getSection("ai", slug)!.label;
  const tabs = courseTabs[slug];
  const isActive = (href: string) => (href === "/" ? location === "/" : location === href || location.startsWith(`${href}/`));
  const current = tabs.find((t) => isActive(t.href));
  const module = location.match(/^\/modules\/([^/]+)/);

  const trail = [
    { label: "Atlas", href: "/atlas" },
    { label: "Courses", href: "/ai" },
    location === "/" ? { label: title } : { label: title, href: `/ai/${slug}` },
  ];
  if (module) trail.push({ label: "Modules", href: `/ai/${slug}/modules` }, { label: moduleLabel?.(module[1]) ?? "Module" });
  else if (current && location !== "/") trail.push({ label: current.label });

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-1">
          <Crumbs trail={trail} />
          <nav aria-label={`${title} sections`} className="-mx-5 overflow-x-auto border-b border-border px-5 sm:mx-0 sm:px-0">
            <ul className="flex gap-6 font-atlas-mono text-[13px] uppercase tracking-[0.06em] sm:gap-8">
              {tabs.map((t) => (
                <li key={t.href} className="shrink-0">
                  <Link
                    href={t.href}
                    aria-current={isActive(t.href) ? "page" : undefined}
                    className="-mb-px flex min-h-11 items-center border-b-2 border-transparent text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-12 sm:gap-16">{children}</div>
      </div>
    </MotionConfig>
  );
}

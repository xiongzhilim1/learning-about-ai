import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import "./atlas.css";
import { unopened, volumes } from "./volumes";

const nav = [
  { href: "/atlas", label: "Atlas" },
  { href: "/atlas/ai", label: "AI map" },
  { href: "/ai", label: "Courses" },
  { href: "/about", label: "About" },
];
const footer = [
  { href: "/atlas", label: "Atlas", note: `${volumes.length + unopened.length} volumes, ${volumes.length} open` },
  { href: "/ai", label: "Courses", note: "prompting, context and harness engineering" },
  { href: "/about", label: "About", note: "Xiong Zhi Lim" },
];

/** A new page starts at the top. Back and Forward keep the scroll position the browser restores. */
function useScrollToTop(path: string) {
  const popped = useRef(false);
  useEffect(() => {
    const onPop = () => (popped.current = true);
    window.addEventListener("popstate", onPop, true);
    return () => window.removeEventListener("popstate", onPop, true);
  }, []);
  useEffect(() => {
    // A link such as "/atlas/ai#by-shape" opens at that section.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!popped.current) window.scrollTo(0, 0);
    popped.current = false;
  }, [path]);
}

export default function AtlasShell({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  useScrollToTop(path);

  return (
    <div className="atlas min-h-screen bg-background text-foreground font-atlas leading-normal px-5 sm:px-[5vw] xl:px-[72px] pt-4 sm:pt-8 pb-16">
      <div className="mx-auto max-w-[1280px] flex flex-col gap-8 sm:gap-10">
        <header className="flex flex-wrap items-center justify-between gap-x-6 border-b border-border pb-2 font-atlas-mono text-[13px] tracking-[0.04em] uppercase">
          <Link href="/" className="min-h-11 flex items-center">
            Xiong Zhi Lim · An atlas of shapes
          </Link>
          <nav aria-label="Atlas" className="flex flex-wrap gap-x-6">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href || (href === "/ai" && path.startsWith("/ai/")) ? "page" : undefined}
                className="min-h-11 flex items-center text-muted-foreground hover:text-foreground aria-[current=page]:text-primary"
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="flex flex-col gap-8 sm:gap-10">{children}</main>
        <footer className="flex flex-col gap-3 border-t border-border pt-4">
          <nav aria-label="Site" className="flex flex-wrap gap-x-10 gap-y-1">
            {footer.map(({ href, label, note }) => (
              <Link key={href} href={href} className="min-h-11 flex items-center text-[15px] text-muted-foreground hover:text-foreground">
                <span className="text-foreground">{label}</span>&nbsp;· {note}
              </Link>
            ))}
          </nav>
          <p className="font-atlas-mono text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Xiong Zhi Lim</p>
        </footer>
      </div>
    </div>
  );
}

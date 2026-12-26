import { Link, useLocation } from "wouter";
import { useState } from "react";
import {
  Network,
  BookOpen,
  Scroll,
  Layers,
  FlaskConical,
  Library,
  PlayCircle,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Network },
  { href: "/mental-model", label: "Mental Model", icon: BookOpen },
  { href: "/tenets", label: "Tenets", icon: Scroll },
  { href: "/modules", label: "Modules", icon: Layers },
  { href: "/exercises", label: "Exercises", icon: FlaskConical },
  { href: "/resources", label: "Resources", icon: Library },
  { href: "/simulator", label: "Simulator", icon: PlayCircle },
];

export default function HarnessEngineeringLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <div>
      <div className="border-b" style={{ borderColor: "#E8E0D4", background: "rgba(253,251,247,0.6)" }}>
        <div className="container flex items-center justify-between h-12">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: "#5A7E66" }}>
              <Network className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold" style={{ fontFamily: "'Fraunces', serif", color: "#2D2A26" }}>
              Harness Engineering
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 no-underline"
                  style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    background: active ? "rgba(90,126,102,0.08)" : "transparent",
                    color: active ? "#5A7E66" : "#4A453E",
                  }}
                >
                  <Icon className="w-3 h-3" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button className="md:hidden p-1.5 rounded-md" onClick={() => setMobileOpen(!mobileOpen)} style={{ color: "#4A453E" }}>
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t" style={{ borderColor: "#E8E0D4" }}>
            <nav className="container py-2 flex flex-col gap-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium no-underline"
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: "'Source Sans 3', sans-serif",
                      background: active ? "rgba(90,126,102,0.08)" : "transparent",
                      color: active ? "#5A7E66" : "#4A453E",
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {location !== "/" && (
        <div className="container py-3">
          <div className="flex items-center gap-1.5 text-xs" style={{ fontFamily: "'Source Sans 3', sans-serif", color: "#6B6560" }}>
            <a href="/atlas" className="hover:underline no-underline" style={{ color: "#6B6560" }}>Atlas</a>
            <ChevronRight className="w-3 h-3" />
            <a href="/ai" className="hover:underline no-underline" style={{ color: "#6B6560" }}>Courses</a>
            <ChevronRight className="w-3 h-3" />
            <Link href="/" className="hover:underline no-underline" style={{ color: "#6B6560" }}>Harness Engineering</Link>
            <ChevronRight className="w-3 h-3" />
            <span style={{ color: "#5A7E66" }}>
              {navItems.find((n) => isActive(n.href))?.label || "Page"}
            </span>
          </div>
        </div>
      )}

      <main>{children}</main>
    </div>
  );
}

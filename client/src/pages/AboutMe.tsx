import type { ReactNode } from "react";
import Label from "@/atlas/components/Label";
import { useTitle } from "@/lib/useTitle";

const sections = [
  { id: "who-i-am", n: "01", label: "Who I am" },
  { id: "how-i-got-here", n: "02", label: "How I got here" },
  { id: "what-i-keep-returning-to", n: "03", label: "What I keep returning to" },
];

function Section({ id, n, label, children }: { id: string; n: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="flex scroll-mt-8 flex-col gap-5">
      <Label as="span" className="text-[13px]">{n} · {label}</Label>
      <h2 id={`${id}-h`} className="-mt-2 text-[clamp(1.6rem,3vw,2rem)] leading-tight">{label}</h2>
      {children}
    </section>
  );
}

const lead = "text-lg leading-relaxed text-foreground sm:text-xl";
const body = "text-base leading-[1.75] text-secondary-foreground sm:text-[17px]";

const truths: [string, ReactNode][] = [
  [
    "Purpose is a question, not a destination.",
    <>Held too tightly, it becomes a cage. Held too loosely, it becomes drift. The work is to follow the breadcrumbs gently. What pulls at you. What keeps coming back. Refine over years, not weekends.</>,
  ],
  [
    "Many of the deepest truths are held opposites.",
    <>Stress and recovery. Conviction and openness. Care personally <em>and</em> challenge directly. Be the expert <em>and</em> be the beginner. The instinct is always to resolve a tension. But resolving it often kills the very thing the tension was generating.</>,
  ],
  [
    "Beauty decenters the self.",
    <>Where arguments fail, beauty can succeed. It moves the heart, not just the mind. And the observer of beauty receives a passion to share it.</>,
  ],
  [
    "Transformation follows attention.",
    <>What you consistently behold shapes what you become. (2 Corinthians 3:18, but also Shreyas Doshi.) Masters of craft. Beauty. People who do things you want to but can't yet. Calibration matters more than hero worship.</>,
  ],
  [
    "Work as co-creation. Sabbath as freedom.",
    <>Work matters to me, deeply. It's a primary vehicle for meaning, competency, and service to the world. Sabbath matters too. It's how I remember I'm not the one keeping the world running. Neither alone is the full thing.</>,
  ],
];

export default function AboutMe() {
  useTitle("About");

  return (
    <>
      <header className="flex flex-col gap-4">
        <Label className="text-primary">About</Label>
        <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.05]">
          Hi, I'm <span className="font-atlas-serif italic text-primary">Xiong Zhi</span>.
        </h1>
        <p className="text-lg text-secondary-foreground sm:text-xl">
          Who I am, the road I took, what I keep coming back to.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,680px)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ol className="sticky top-8 flex flex-col">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-11 items-center gap-2.5 font-atlas-mono text-xs uppercase tracking-[0.06em] text-muted-foreground hover:text-foreground">
                  <span className="font-atlas-serif text-sm normal-case italic text-primary">{s.n}</span>
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#swap-insights" className="flex min-h-11 items-center gap-2.5 font-atlas-mono text-xs uppercase tracking-[0.06em] text-muted-foreground hover:text-foreground">
                <span aria-hidden="true" className="text-primary">&rarr;</span>
                Let's swap insights
              </a>
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-16">
          <Section {...sections[0]}>
            <p className={lead}>
              I'm a Christian, and that, honestly, is what gives this life its purpose, its meaning, and the comfort to sit with the mysteries and tensions, both the things within this heart and mind, and the things far beyond my control.
            </p>
            <p className={body}>
              I love life, in its beauty and its majesty, that we are so small, a speckle in the continuum of time, so pointless, so meaningless, yet in that we can dare, we can dream, we can hope, we can have faith. That is what makes a small life beautiful.
            </p>
            <p className={body}>
              I'm presently curious about second brains, brain protocols, team and org brain formation, experimenting with what makes a good digital brain and drawing lots of reference from a good first one: the human brain. The thing I keep noticing: a digital brain only feels alive when it has opinions, not just memory.
            </p>
            <p className={body}>
              Day job: <strong className="font-semibold text-foreground">Client Solutions Director at Meta</strong>, for top e-commerce players in the Greater China region.
            </p>
            <p className={body}>
              On the side, I'm building toward an Agentic Economy that's finding its footing. AI agents that don't just browse, but{" "}
              <span className="text-primary">act, monitor, transact, loop, judge, self-heal, climb the hill</span>.
            </p>
            <p className={body + " text-muted-foreground"}>The question underneath all of it:</p>
            <figure className="atlas-grid flex flex-col gap-3 border border-border border-l-2 border-l-primary p-5 sm:p-6">
              <Label as="span" className="text-primary">The question</Label>
              <blockquote className="text-lg leading-relaxed text-foreground">
                How might we compound our defensible value as humans (conviction, judgment, taste, meta-cognition), not fear but enjoy the capabilities of AI, and even more, this life with all its beauty, all its tragedies, and the presence of Christ in it, so that we love people, steward our gifts, and make memories?
              </blockquote>
            </figure>
            <p className="text-[15px] leading-relaxed text-secondary-foreground">
              Where I'm leaning, for now:{" "}
              <strong className="font-semibold text-foreground">build the digital brain that helps people compound the human parts, not replace them.</strong>
            </p>
          </Section>

          <Section {...sections[1]}>
            <p className={lead}>
              Honestly? Somehow haha. Started out in the Air Force as an engineer, fresh-eyed and looking for purpose, and that was where I committed to my first career after university.
            </p>
            <p className={body}>
              After that, I followed the curiosity. Tried software engineering. Then product management in blockchain finance. Then payments. Now social adtech. Not a straight line by any stretch, but each door pulled at me in some way, and each one turned out to be worth walking through.
            </p>
            <p className={body}>
              A series of open doors. Kind people and friends who said "you should try this." A hunger to see how different worlds actually run, where smart and intelligent people gather, where the beauty in things quietly lives.
            </p>
          </Section>

          <Section {...sections[2]}>
            <p className={lead}>
              This is the part that's harder to put on a CV. It's also the thing that quietly connects everything above. The wonder underneath the careers.
            </p>
            <p className="text-sm italic leading-relaxed text-muted-foreground">
              Auto-synthesised from my <em>formation-brain</em>, a personal LLM-wiki of interlinked notes on the people, ideas, and questions shaping who I am becoming. Credit:{" "}
              <a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                Andrej Karpathy's LLM Wiki
              </a>{" "}
              pattern.
            </p>
            <ol className="border-t border-border">
              {truths.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[28px_1fr] gap-x-4 border-b border-border py-6 sm:grid-cols-[40px_1fr]">
                  <span aria-hidden="true" className="font-atlas-serif text-xl italic leading-tight text-primary">{i + 1}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-normal leading-snug">{title}</h3>
                    <p className={body}>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Outside of work, I facilitate small groups, real conversations, emotional processing. It keeps me close to the part of being human that no CV captures.
            </p>
          </Section>

          <section id="swap-insights" aria-labelledby="swap-insights-h" className="flex scroll-mt-8 flex-col gap-4">
            <h2 id="swap-insights-h" className="text-[clamp(1.6rem,3vw,2rem)] leading-tight">Let's swap insights</h2>
            <p className={body}>
              If you're building for a future where AI agents are intelligent, transactional participants, or if any of the above resonated, I'd love to connect.
            </p>
            <div>
              <a
                href="https://www.linkedin.com/in/limxiongzhi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 border border-primary bg-primary px-[18px] font-atlas-mono text-sm text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground"
              >
                LinkedIn <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

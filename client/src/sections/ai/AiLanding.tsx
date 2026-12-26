import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";
import { CheckedLine, Crumbs, Label, PartChips, Placeholder, abs } from "./components/CourseKit";
import { mapParts, mapPath, mapZones } from "./courseMap";
import { courses } from "./courses";

/** The courses front door: three courses in order, and where each sits on the AI map. */
export default function AiLanding() {
  useTitle("Courses");
  const uncovered = mapParts.filter((p) => !courses.some((c) => c.parts.includes(p.id)));

  return (
    <>
      <section className="flex flex-col gap-4">
        <Crumbs trail={[{ label: "Atlas", href: "/atlas" }, { label: "Courses" }]} />
        <Label className="text-primary">Vol. I · AI · Courses</Label>
        <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.05]">Courses</h1>
        <p className="max-w-[62ch] text-lg leading-relaxed text-secondary-foreground sm:text-xl">
          Three courses that build on each other, from writing one good prompt, through choosing what a model sees on each turn, to engineering the system an agent runs inside.
        </p>
      </section>

      <section aria-label="The three courses">
        <ol className="flex flex-col gap-4">
          {courses.map((c) => (
            <li key={c.slug} className="grid gap-4 border border-border p-5 sm:p-7 lg:grid-cols-[72px_1fr_1fr] lg:gap-7">
              <span aria-hidden="true" className="font-atlas-serif text-[34px] italic leading-none text-primary lg:text-[44px]">
                {String(c.n).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-3">
                <h2 className="text-2xl sm:text-3xl">
                  <span className="sr-only">Course {c.n}: </span>
                  {c.title}
                </h2>
                <p className="text-secondary-foreground">{c.description}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1">
                  {c.counts.map((t) => (
                    <Label as="span" key={t}>{t}</Label>
                  ))}
                  <Label as="span"><Placeholder>who it is for: owner to confirm</Placeholder></Label>
                </p>
                <CheckedLine />
                <div className="pt-2">
                  <Link
                    href={`/ai/${c.slug}`}
                    className={
                      "inline-flex min-h-11 items-center gap-2.5 border px-[18px] font-atlas-mono text-sm transition-colors " +
                      (c.n === 1 ? "border-primary bg-primary text-primary-foreground hover:bg-foreground hover:border-foreground" : "border-input hover:border-primary")
                    }
                  >
                    Start the course <span aria-hidden="true">&rarr;</span>
                    <span className="sr-only">: {c.title}</span>
                  </Link>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <Label as="h3">On the AI map · {c.parts.length} of {mapParts.length} parts</Label>
                <PartChips ids={c.parts} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <figure className="atlas-grid flex flex-col gap-5 border border-border p-5 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
          <figcaption>
            <Label as="span" className="text-primary">Fig. Where the courses sit on the map</Label>
          </figcaption>
          <p aria-hidden="true" className="flex flex-wrap gap-x-4">
            {courses.map((c) => (
              <Label as="span" key={c.slug}>{c.n} {c.title.split(" ")[0]}</Label>
            ))}
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_2.4fr_1fr] lg:gap-7">
          {mapZones.map((z) => (
            <div key={z.id} className="flex flex-col gap-2.5">
              <Label as="h3">{z.name}</Label>
              <ul className={z.id === "run" ? "gap-7 md:columns-2" : ""}>
                {mapParts
                  .filter((p) => p.zone === z.id)
                  .map((p) => {
                    const by = courses.filter((c) => c.parts.includes(p.id));
                    return (
                      <li key={p.id} className="flex min-h-[34px] break-inside-avoid items-center gap-2.5 border-b border-border/60">
                        <span aria-hidden="true" className="w-6 font-atlas-serif text-[15px] italic text-muted-foreground">{p.n}</span>
                        <span className="flex-1 text-[15px]">{p.name}</span>
                        <span className="sr-only">
                          {by.length ? `covered by course ${by.map((c) => c.n).join(" and ")}` : "not covered by any course"}
                        </span>
                        <span aria-hidden="true" className="flex gap-1.5">
                          {courses.map((c) => (
                            <span
                              key={c.slug}
                              className={
                                "flex size-[18px] items-center justify-center border font-atlas-mono text-[10px] " +
                                (by.includes(c) ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")
                              }
                            >
                              {c.n}
                            </span>
                          ))}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[15px] text-secondary-foreground">
          {uncovered.length > 0 && <>No course covers {uncovered.map((p) => p.name).join(" or ")} yet, and Post-training only lightly. </>}
          <Link href={abs(mapPath)} className="inline-flex min-h-11 items-center text-primary hover:underline">
            Open the AI map <span aria-hidden="true">&nbsp;&rarr;</span>
          </Link>
        </p>
      </figure>
    </>
  );
}

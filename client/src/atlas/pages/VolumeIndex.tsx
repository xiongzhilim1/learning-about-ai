import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";
import Label from "../components/Label";
import { count, viewAt } from "../history";
import { unopened, volumes } from "../volumes";

export default function VolumeIndex() {
  useTitle("Atlas");
  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-10">
        <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] leading-none">The same shapes keep turning up in different fields.</h1>
        <p className="max-w-[520px] text-lg leading-relaxed text-secondary-foreground">
          Each volume maps one field. Its plates take one idea and draw it next to its twin from somewhere else. If you understand one, you already half understand the other.
        </p>
      </section>

      <section aria-labelledby="volumes" className="flex flex-col gap-4">
        <Label as="h2" id="volumes">Volumes</Label>
        <ul className="grid gap-4 md:grid-cols-[3fr_2fr]">
          {volumes.map((v) => {
            const now = viewAt(v, v.snapshots.length - 1);
            return (
              <li key={v.id}>
                <Link href={v.path} className="flex h-full min-h-60 flex-col gap-3 border border-foreground p-6 transition-colors hover:border-primary">
                  <Label className="text-primary">Vol. {v.numeral}</Label>
                  <h3 className="text-6xl leading-none">{v.name}</h3>
                  <p className="text-lg text-secondary-foreground">{v.summary}</p>
                  <Label as="span" className="mt-auto">
                    {count(now.parts.length, "part")} · {count(now.plates.filter((p) => p.status === "drawn").length, "plate")}
                  </Label>
                </Link>
              </li>
            );
          })}
          <li>
            <ul className="grid h-full gap-4">
              {unopened.map((name) => (
                <li key={name} className="flex items-center justify-between gap-4 border border-dashed border-border px-6 py-4 text-muted-foreground">
                  <h3 className="text-2xl">{name}</h3>
                  <Label as="span">Not yet open</Label>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </section>
    </>
  );
}

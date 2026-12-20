import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";

export default function NothingHere() {
  useTitle("Nothing drawn here | Atlas");
  return (
    <section className="flex flex-col items-start gap-4 py-16">
      <h1 className="text-4xl">Nothing is drawn here yet.</h1>
      <Link href="/atlas" className="min-h-11 flex items-center font-atlas-mono text-sm text-primary underline underline-offset-4">
        See the volumes
      </Link>
    </section>
  );
}

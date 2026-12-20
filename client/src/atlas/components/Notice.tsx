/** Says on screen when a volume is test data. */
export default function Notice({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="sticky top-0 z-30 bg-primary px-4 py-2 font-atlas-mono text-sm text-primary-foreground">{text}</p>;
}

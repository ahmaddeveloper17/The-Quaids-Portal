import { getSources } from "@/lib/historical-sources";
import { cn } from "@/lib/utils";

type SourceLinksProps = {
  ids: ReadonlyArray<string>;
  label?: string;
  tone?: "dark" | "light";
  className?: string;
};

export function SourceLinks({
  ids,
  label = "Sources",
  tone = "dark",
  className,
}: SourceLinksProps) {
  const sources = getSources(ids);

  if (!sources.length) {
    return null;
  }

  return (
    <p
      className={cn(
        "text-[0.6875rem] leading-relaxed tracking-[0.02em]",
        tone === "dark" ? "text-ivory/65" : "text-charcoal/70",
        className,
      )}
    >
      <span className="mr-1.5 font-medium tracking-[0.18em] uppercase">{label}:</span>
      {sources.map((source, index) => (
        <span key={source.id}>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "underline decoration-current/40 underline-offset-4 transition-colors",
              tone === "dark" ? "hover:text-gold" : "hover:text-pakistan-green",
            )}
          >
            {source.shortLabel ?? source.institution}
          </a>
          {index < sources.length - 1 ? <span aria-hidden> · </span> : null}
        </span>
      ))}
    </p>
  );
}

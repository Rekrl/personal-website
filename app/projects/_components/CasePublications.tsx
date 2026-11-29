import type { Accent, Publication } from "../_data/types";
import { ACCENT_TEXT, ACCENT_HOVER_BORDER, ACCENT_CHIP } from "./accents";
import SectionLabel from "../../components/SectionLabel";

export default function CasePublications({
  n,
  publications,
  accent,
}: {
  n?: string;
  publications: Publication[];
  accent: Accent;
}) {
  return (
    <section className="px-6 md:px-16 py-20 border-b border-border">
      <SectionLabel n={n} title="published" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-grid max-w-5xl">
        {publications.map((p) => (
          <article
            key={p.title}
            className={`bg-surface p-6 border border-border ${ACCENT_HOVER_BORDER[accent]} transition-colors flex flex-col`}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`text-[10px] border px-2 py-0.5 tracking-widest uppercase ${ACCENT_CHIP[accent]}`}
              >
                {p.kind}
              </span>
              <span className="text-muted-5 text-xs tracking-wide">{p.date}</span>
            </div>
            <h3 className="font-bold leading-snug mb-2">{p.title}</h3>
            <p className="text-muted-4 text-xs mb-1">{p.authors.join(" · ")}</p>
            <p className={`text-xs mb-4 ${ACCENT_TEXT[accent]}`}>{p.venue}</p>
            {p.summary && (
              <p className="text-muted-2 text-sm leading-relaxed mb-6">{p.summary}</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-auto">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-widest uppercase text-muted-3 hover:text-foreground transition-colors"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

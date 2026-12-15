import type { QA } from "@/lib/content";

export default function QACard({ item, index }: { item: QA; index: number }) {
  return (
    <li className="card p-6">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 font-display text-sm text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-snug">{item.question}</h3>
          <blockquote className="quote mt-3">&ldquo;{item.quote}&rdquo;</blockquote>
          {item.note ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.note}</p>
          ) : null}
        </div>
      </div>
    </li>
  );
}

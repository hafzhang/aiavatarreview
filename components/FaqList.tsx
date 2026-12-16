import Link from "next/link";

export default function FaqList({
  items,
}: {
  items: {
    q: string;
    a: string;
    link?: { href: string; label: string };
  }[];
}) {
  return (
    <div className="divide-y divide-line border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <h3 className="font-display text-lg leading-snug">{item.q}</h3>
            <span
              aria-hidden
              className="mt-1 shrink-0 text-muted transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">
            {item.a}
          </p>
          {item.link ? (
            <Link
              href={item.link.href}
              className="mt-2 inline-block text-sm font-semibold underline underline-offset-4"
            >
              {item.link.label} →
            </Link>
          ) : null}
        </details>
      ))}
    </div>
  );
}

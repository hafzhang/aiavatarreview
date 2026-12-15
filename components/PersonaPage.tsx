import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import QACard from "@/components/QACard";
import { comparisons, type Persona } from "@/lib/content";
import { links, site } from "@/lib/site";

export default function PersonaPage({
  persona,
  other,
}: {
  persona: Persona;
  other: Persona;
}) {
  const path = `/${persona.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${persona.name} — Nuance Labs avatar, first-hand review`,
          description: persona.tagline,
          image: `${site.url}${persona.image}`,
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          inLanguage: "en",
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}${path}`,
          about: {
            "@type": "Person",
            name: persona.name,
            description: `${persona.name} is a real-time conversational avatar created by Nuance Labs.`,
          },
        }}
      />

      {/* Hero */}
      <article>
        <header className="wrap pt-14 pb-12 md:pt-20">
          <nav className="text-sm text-muted">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{persona.name}</span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
            {persona.name} from Nuance Labs — notes from a real conversation
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="tag">Tested {persona.testedOn}</span>
            <span className="tag">Research preview</span>
            <span className="tag">English only</span>
          </div>

          <blockquote className="mt-8 max-w-3xl border-l-2 border-ink pl-5 font-display text-xl leading-relaxed md:text-2xl">
            &ldquo;{persona.headlineQuote}&rdquo;
            <footer className="mt-3 font-sans text-sm not-italic text-muted">
              — {persona.name}, introducing herself
            </footer>
          </blockquote>
        </header>

        {/* Portrait + facts */}
        <section className="wrap pb-16">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-start">
            <figure className="card overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={persona.image}
                  alt={`${persona.name}, a real-time avatar built by Nuance Labs`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <figcaption className="border-t border-line px-4 py-3 text-xs text-muted">
                {persona.name} during our session. The frame moves while she
                talks; it is not a looping clip.
              </figcaption>
            </figure>

            <div>
              <h2 className="font-display text-2xl">How she comes across</h2>
              <ul className="mt-4 space-y-3">
                {persona.personality.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-[15px] leading-relaxed text-muted"
                  >
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Where to find her
                </p>
                <a
                  href={persona.slug === "emma" ? links.emma : links.app}
                  className="mt-2 block text-[15px] font-semibold underline underline-offset-4"
                >
                  {persona.slug === "emma"
                    ? "emma.nuancelabs.ai"
                    : "app.nuancelabs.ai"}
                </a>
                <p className="mt-2 text-sm text-muted">
                  {persona.slug === "emma"
                    ? "Both personas also load inside app.nuancelabs.ai."
                    : "There is no standalone Nora subdomain — she lives inside the preview app."}
                </p>
                <Link
                  href="/access"
                  className="mt-3 inline-block text-sm font-semibold underline underline-offset-4"
                >
                  What's confirmed about access →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Q&A */}
        <section className="border-y border-line bg-white/60">
          <div className="wrap py-16">
            <div className="narrow !mx-0 max-w-2xl">
              <h2 className="font-display text-3xl">
                Eight questions we asked {persona.name}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                These are the questions a visitor actually wants answered, not a
                benchmark suite. Every quote below is from our own session —
                lightly cleaned where the audio cut out, never rewritten.
              </p>
            </div>

            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {persona.questions.map((item, i) => (
                <QACard key={item.question} item={item} index={i} />
              ))}
            </ol>
          </div>
        </section>

        {/* Moments */}
        <section className="wrap py-16">
          <h2 className="font-display text-3xl">Small moments worth keeping</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            The eight answers above are the headline. This is everything else
            that made the session feel like a conversation rather than a demo.
          </p>
          <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {persona.extra.map((item) => (
              <div key={item.label} className="border-t border-line pt-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Limits */}
        <section className="wrap pb-16">
          <div className="card p-7">
            <h2 className="font-display text-2xl">Where she stops</h2>
            <ul className="mt-4 space-y-3">
              {persona.limits.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-[15px] leading-relaxed text-muted"
                >
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="tbd mt-6">
              Still unverified: latency in milliseconds, session length limit,
              and whether an account is required. We have not completed signup,
              and we would rather leave a gap than invent a number.
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section className="border-t border-line bg-white/60">
          <div className="wrap py-16">
            <h2 className="font-display text-3xl">
              {persona.name} vs {other.name}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Nuance Labs has never published a comparison of its two personas.
              This is drawn entirely from our two sessions.
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-ink/[0.15]">
                    <th className="w-40 py-3 pr-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      &nbsp;
                    </th>
                    <th className="py-3 pr-6 font-display text-lg">Emma</th>
                    <th className="py-3 font-display text-lg">Nora</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row) => (
                    <tr key={row.label} className="border-b border-line align-top">
                      <th className="py-4 pr-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                        {row.label}
                      </th>
                      <td className="py-4 pr-6 text-muted">{row.emma}</td>
                      <td className="py-4 text-muted">{row.nora}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Link
              href={`/${other.slug}`}
              className="mt-8 inline-block rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold hover:bg-line/40"
            >
              Read the {other.name} notes →
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}

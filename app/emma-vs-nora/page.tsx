import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { comparisons } from "@/lib/content";
import { author, links, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Emma vs Nora: How Nuance Labs' Avatars Differ | AI Avatar Review",
  description:
    "Emma and Nora run on the same engine but behave nothing alike. A side-by-side comparison built from two recorded sessions — opening lines, energy, memory, language limits, and which one to pick.",
  path: "/emma-vs-nora",
  image: "/emma.png",
});

const verdict = [
  {
    pick: "Pick Emma if",
    body: "You want to be asked questions back. She opens with food, follows up fast, and keeps the exchange moving — the session feels like being interviewed by someone nosy in a good way.",
  },
  {
    pick: "Pick Nora if",
    body: "You want to sit in a slower conversation. She notices the room behind you, waits through silence, and tells you a story instead of filling the gap with a question.",
  },
];

const shared = [
  "Same lab: both are Nuance Labs research-preview personas.",
  "Same delivery: generated face, generated voice, real-time and interruptible.",
  "English only — both say so when asked, and neither translates.",
  "Both remember what you tell them between sessions.",
  "Neither has a published price, quota, or signup flow.",
];

const faq = [
  {
    q: "Are Emma and Nora the same AI?",
    a: "Same engine and same lab, different persona. Emma is built around food and people's stories; Nora around animals, pets and weather. Their delivery, pacing and even their opening lines differ, which you notice within the first thirty seconds.",
  },
  {
    q: "Do Emma and Nora know each other?",
    a: "They know of each other but have never spoken. Emma calls Nora “a colleague of mine, different face, different voice, all about animals.” Nora says “I know of her… food's her thing.” Both describe the other accurately without claiming a conversation.",
  },
  {
    q: "Which one is better?",
    a: "Neither, in the abstract. Emma is better if you want a fast, curiosity-driven exchange; Nora is better if you want to be listened to and left some silence. A five-minute session with each settles it faster than any table.",
  },
  {
    q: "Can I switch between them mid-conversation?",
    a: "You switch personas, not conversations. Both load inside app.nuancelabs.ai, and each keeps her own memory of what you told her. Emma will not know what you told Nora.",
  },
  {
    q: "Is Nora officially launched?",
    a: "No. Emma has a launch article and a standalone subdomain; Nora has neither and is only reachable inside the preview app. As of December 15, 2026 there is no official Nora page to compare against.",
  },
];

export default function EmmaVsNoraPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Emma vs Nora: how Nuance Labs' two avatars differ",
          description:
            "A side-by-side comparison of Emma and Nora built from two recorded sessions: personality, opening lines, memory, language limits and which to pick.",
          image: `${site.url}/emma.png`,
          datePublished: site.testedISO,
          dateModified: site.testedISO,
          inLanguage: "en",
          author: {
            "@type": "Person",
            name: author.name,
            url: `${site.url}${author.path}`,
            sameAs: [author.profile],
          },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}/emma-vs-nora`,
          about: [
            { "@type": "Person", name: "Emma" },
            { "@type": "Person", name: "Nora" },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <article>
        <header className="wrap pt-14 pb-10 md:pt-20">
          <nav className="text-sm text-muted">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">Emma vs Nora</span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
            Emma vs Nora: same engine, two different conversations
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Nuance Labs has never published a comparison of its two personas —
            there is no official table, no &ldquo;which one is for you&rdquo;
            page, and no launch article for Nora at all. This comparison comes
            from two sessions we recorded on {site.verified}, one with each
            avatar, both inside the same preview app.
          </p>
          <p className="mt-4 text-sm text-muted">
            By{" "}
            <Link
              href={author.path}
              className="font-semibold text-ink underline underline-offset-4"
            >
              {author.name}
            </Link>{" "}
            · Tested {site.verified}
          </p>
        </header>

        <section className="wrap pb-14">
          <div className="grid gap-6 md:grid-cols-2">
            {verdict.map((v) => (
              <div key={v.pick} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {v.pick}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {v.body}
                </p>
                <Link
                  href={v.pick.includes("Emma") ? "/emma" : "/nora"}
                  className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
                >
                  Read the {v.pick.includes("Emma") ? "Emma" : "Nora"} notes →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-white/60">
          <div className="wrap py-14">
            <h2 className="font-display text-3xl">Side by side</h2>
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
          </div>
        </section>

        <section className="wrap py-14">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">What they share</h2>
              <ul className="mt-5 space-y-3">
                {shared.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-[15px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-3xl">Where they diverge</h2>
              <div className="mt-5 space-y-5">
                <blockquote className="border-l-2 border-ink pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Emma, opening a session
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed">
                    &ldquo;What&apos;s the best thing you&apos;ve eaten
                    today?&rdquo;
                  </p>
                </blockquote>
                <blockquote className="border-l-2 border-ink pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Nora, opening a session
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed">
                    &ldquo;I have to ask about the shelf behind you — is that all
                    books or are some of those like little boxes?&rdquo;
                  </p>
                </blockquote>
                <p className="text-[15px] leading-relaxed text-muted">
                  One starts with you, the other starts with the room. That
                  difference holds for the whole session: Emma keeps handing the
                  conversation back with a question, Nora is comfortable letting
                  it go quiet and telling you a story instead.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap pb-14">
          <div className="card p-7">
            <h2 className="font-display text-2xl">Try both before you decide</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Emma has her own page; Nora only exists inside the preview app.
              Both are free of any visible paywall or signup form as of{" "}
              {site.verified}.
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href={links.emma}
                className="text-sm font-semibold underline underline-offset-4"
              >
                emma.nuancelabs.ai ↗
              </a>
              <a
                href={links.app}
                className="text-sm font-semibold underline underline-offset-4"
              >
                app.nuancelabs.ai ↗
              </a>
              <Link
                href="/nuance-labs-access"
                className="text-sm font-semibold underline underline-offset-4"
              >
                Confirmed entry points →
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white/60">
          <div className="wrap py-14">
            <div className="narrow">
              <h2 className="font-display text-3xl">Emma vs Nora questions</h2>
              <div className="mt-8">
                <FaqList items={faq} />
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

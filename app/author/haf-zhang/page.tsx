import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { author, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Haf Zhang — Who Tests the Avatars | AI Avatar Review",
  description:
    "Haf Zhang edits AI Avatar Review. How each avatar was tested, which claims were verified on which date, what was left blank on purpose, and how to reach the person who wrote it.",
  path: "/author/haf-zhang",
  type: "profile",
});

const method = [
  "Every persona is tested live, one at a time, inside Nuance Labs' own preview app. Nothing on this site comes from a press release or a demo reel.",
  "The same question set is asked of Emma and of Nora, in the same order, so the answers can be compared directly.",
  "Quotes are transcribed as spoken and only tidied where the audio dropped out. Wording is never rewritten into a better quote.",
  "Anything that could not be verified — price, quota, country availability, signup requirements — is labelled unverified instead of estimated.",
  "Each page carries the date its claims were checked. When a fact changes, the date and the JSON-LD dateModified change with it.",
];

const reviews = [
  { href: "/emma", label: "Emma — notes from a real conversation" },
  { href: "/nora", label: "Nora — the avatar with no official page" },
  { href: "/emma-vs-nora", label: "Emma vs Nora, side by side" },
  { href: "/nuance-labs-access", label: "Nuance Labs access — what is confirmed" },
  { href: "/emma-ai", label: "Emma AI, explained in one page" },
  { href: "/nora-ai", label: "Nora AI, explained in one page" },
];

export default function AuthorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: author.name,
          url: `${site.url}${author.path}`,
          jobTitle: author.role,
          description:
            "Editor of AI Avatar Review. Tests real-time conversational avatars first-hand and documents the sessions, including what could not be verified.",
          sameAs: [author.profile],
          knowsAbout: [
            "Real-time AI avatars",
            "Conversational AI",
            "Nuance Labs Emma and Nora",
          ],
          worksFor: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
        }}
      />

      <section className="wrap pt-14 pb-10 md:pt-20">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{author.name}</span>
        </nav>

        <h1 className="mt-6 font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
          {author.name}
        </h1>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.08em] text-muted">
          {author.role} · Testing since {site.verified}
        </p>

        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
          <p>
            I write AI Avatar Review, an independent site about real-time
            talking avatars. Right now that means Nuance Labs and its two
            personas, Emma and Nora — a product with a launch page, an API
            platform, and almost no documentation of what a session is actually
            like.
          </p>
          <p>
            So the approach is simple: I open the thing, talk to it, write down
            what it says, and publish the session date. If I could not confirm a
            fact — a price, a quota, whether an account is required — the page
            says so instead of guessing.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="wrap py-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl">How this site is tested</h2>
            <ol className="mt-6 space-y-4">
              {method.map((line, i) => (
                <li key={line} className="flex gap-4 text-[15px] leading-relaxed text-muted">
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">Reviews and notes</h2>
            <ul className="mt-5 space-y-3">
              {reviews.map((r) => (
                <li key={r.href} className="border-t border-line pt-3">
                  <Link
                    href={r.href}
                    className="text-[15px] font-semibold underline underline-offset-4"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-2xl">Corrections and contact</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              If a quote on this site does not match what you heard in your own
              session, or a fact has changed since {site.verified}, send the page
              and the correction. Verified corrections get applied with the new
              check date.
            </p>
            <a
              href={author.profile}
              className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
            >
              github.com/hafzhang ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

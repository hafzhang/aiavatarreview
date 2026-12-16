import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { accessFaq } from "@/lib/content";
import { author, links, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title:
    "Nuance Labs Access — Where to Talk to Emma & Nora | AI Avatar Review",
  description:
    "Where do you actually go to talk to Nuance Labs' avatars? The three confirmed entry points, verified 15 December 2026, what is still unverified, and what to do if you cannot get in.",
  path: "/nuance-labs-access",
  image: "/nuance-labs-access.png",
});

const entryPoints = [
  {
    label: "Emma, standalone",
    href: links.emma,
    display: "emma.nuancelabs.ai",
    status: "Linked from the official homepage as “Meet Emma”",
    note: "The only entry point Nuance Labs actually promotes. Start here.",
  },
  {
    label: "Research preview app",
    href: links.app,
    display: "app.nuancelabs.ai",
    status: "Loads both personas",
    note: "The app shell behind the preview. Our sessions with both Emma and Nora ran here.",
  },
  {
    label: "API platform",
    href: links.platform,
    display: "platform.nuancelabs.ai",
    status: "Linked from the official homepage as “Get the API”",
    note: "For developers. Documentation and pricing are not public, so we have not tested it.",
  },
];

const unverified = [
  "Whether an account is required at all — email, Google login, or nothing.",
  "Whether there is a waitlist. Third-party blogs mention one; Nuance Labs' own pages do not show it.",
  "Whether an invite code is needed.",
  "Whether either avatar is usable outside the United States.",
  "Whether it runs in a mobile browser or only on desktop.",
  "Any usage limit, session length or free quota.",
];

export default function NuanceLabsAccessPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Nuance Labs access — where to actually talk to Emma and Nora",
          description:
            "The confirmed entry points for Nuance Labs' Emma and Nora avatars, and what remains unverified.",
          image: `${site.url}/nuance-labs-access.png`,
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
          mainEntityOfPage: `${site.url}/nuance-labs-access`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: accessFaq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <section className="wrap pt-14 pb-12 md:pt-20">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">Nuance Labs access</span>
        </nav>

        <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
          Where to actually talk to Emma and Nora
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          There is no obvious &ldquo;Try it&rdquo; button anywhere on Nuance
          Labs&apos; site. This page lists what is confirmed as of{" "}
          {site.verified}, and — just as importantly — what is not.
        </p>
        <p className="mt-4 text-sm text-muted">
          By{" "}
          <Link
            href={author.path}
            className="font-semibold text-ink underline underline-offset-4"
          >
            {author.name}
          </Link>{" "}
          · Checked {site.verified}
        </p>
      </section>

      <section className="wrap pb-16">
        <h2 className="font-display text-2xl">Confirmed entry points</h2>
        <div className="mt-6 space-y-4">
          {entryPoints.map((p) => (
            <div
              key={p.display}
              className="card flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {p.label}
                </p>
                <a
                  href={p.href}
                  className="mt-1 block font-display text-xl underline underline-offset-4"
                >
                  {p.display} ↗
                </a>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {p.note}
                </p>
              </div>
              <span className="shrink-0 self-start rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-muted sm:self-center">
                {p.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Verified {site.verified}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Nuance Labs&apos; homepage navigation had exactly two actions:
            &ldquo;Meet Emma&rdquo; pointing at emma.nuancelabs.ai and
            &ldquo;Get the API&rdquo; pointing at platform.nuancelabs.ai. We
            found no /try button, no signup form and no pricing link.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="wrap grid gap-10 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">
              What we could not confirm
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              We have not completed a signup, so everything below is still open.
              If a page tells you otherwise without a screenshot, be sceptical.
            </p>
            <ul className="mt-5 space-y-3">
              {unverified.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-[15px] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 font-mono text-xs text-muted"
                  >
                    [ ]
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-2xl">
              If you cannot get in yet
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Until access opens up, the closest thing to a session is watching
              one. Nuance Labs posts clips on its own channels.
            </p>
            <ul className="mt-5 space-y-3 text-[15px]">
              <li>
                <span className="text-muted">YouTube — </span>
                search &ldquo;Nuance Labs Emma&rdquo; for demo clips
              </li>
              <li>
                <span className="text-muted">X — </span>
                @nuancelabs
              </li>
              <li>
                <span className="text-muted">LinkedIn — </span>
                Nuance Labs company page
              </li>
              <li>
                <span className="text-muted">Here — </span>
                <Link href="/emma" className="underline underline-offset-4">
                  Emma&apos;s eight questions
                </Link>{" "}
                and{" "}
                <Link href="/nora" className="underline underline-offset-4">
                  Nora&apos;s
                </Link>
                , in full
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="narrow">
          <h2 className="font-display text-3xl">Access questions</h2>
          <div className="mt-8">
            <FaqList items={accessFaq} />
          </div>
        </div>
      </section>
    </>
  );
}

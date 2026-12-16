import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { author, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Nuance Labs Owner: Who Owns Nuance Labs? | AI Avatar Review",
  description:
    "Nuance Labs is privately held: founded by Fangchang Ma (CEO), Edward Zhang and Karren Yang, backed by Lightspeed and Accel with a $50M Series A, and based in Seattle. Plus why it is not the Microsoft-owned Nuance.",
  path: "/who-owns-nuance-labs",
  image: "/who-owns-nuance-labs.png",
});

const shortAnswers = [
  {
    label: "Founded by",
    value: "Fangchang Ma (CEO), Edward Zhang and Karren Yang",
  },
  {
    label: "Funded by",
    value: "Lightspeed and Accel — $50M Series A",
  },
  {
    label: "Headquarters",
    value: "Seattle, Washington, United States",
  },
];

const founders = [
  {
    name: "Fangchang Ma",
    role: "Co-founder & CEO",
    note: "The public face of the company — named as CEO in Nuance Labs' own materials and in funding coverage.",
  },
  {
    name: "Edward Zhang",
    role: "Co-founder",
    note: "Named as a co-founder alongside Ma.",
  },
  {
    name: "Karren Yang",
    role: "Co-founder",
    note: "Named as a co-founder alongside Ma.",
  },
];

const notPublic = [
  "The equity split between founders and investors.",
  "Whether any investor holds a board majority or a controlling stake.",
  "The full cap table — Lightspeed and Accel are the named backers, not necessarily all of them.",
  "Valuation at the Series A, and whether any secondary sale has happened since.",
];

const comparison = [
  {
    label: "What it makes",
    labs: "Real-time audio-visual avatars — Emma and Nora",
    comms: "Speech recognition and dictation, including Dragon",
  },
  {
    label: "Who owns it",
    labs: "Private: founders plus Lightspeed and Accel",
    comms: "Microsoft, since the deal closed in March 2022",
  },
  {
    label: "Where it sits",
    labs: "Seattle, Washington",
    comms: "Burlington, Massachusetts",
  },
  {
    label: "Website",
    labs: "nuancelabs.ai",
    comms: "nuance.com",
  },
];

const faq = [
  {
    q: "Who owns Nuance Labs?",
    a: "Nuance Labs is privately held. Ownership sits with its three co-founders — Fangchang Ma, Edward Zhang and Karren Yang — and its venture investors, Lightspeed and Accel, who put $50M into the company's Series A round. No public shareholder register exists because the company is not listed.",
  },
  {
    q: "Is Nuance Labs a public company?",
    a: "No. There is no ticker and no public filing stream; the company is venture-backed and private. That also means the exact ownership percentages are not disclosed anywhere.",
  },
  {
    q: "Is Nuance Labs the same company as Nuance Communications?",
    a: "No. Nuance Communications is the Dragon dictation business Microsoft agreed to buy in April 2021 and completed in March 2022. Nuance Labs is a separate, much newer Seattle company building conversational avatars. The names overlap; the ownership, the products and the websites do not.",
  },
  {
    q: "Where is Nuance Labs headquartered?",
    a: "Seattle, Washington. The company describes its avatars as built in Seattle, and that is the location used for it here and on the company's own site.",
  },
];

export default function WhoOwnsNuanceLabsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Nuance Labs owner: who owns Nuance Labs",
          description:
            "Who owns Nuance Labs, who founded it, who invested, where it is based, and why it is not the Microsoft-owned Nuance Communications.",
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
          mainEntityOfPage: `${site.url}/who-owns-nuance-labs`,
          about: {
            "@type": "Organization",
            name: "Nuance Labs",
            url: "https://nuancelabs.ai",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Nuance Labs",
          url: "https://nuancelabs.ai",
          description:
            "Seattle AI research lab building real-time audio-visual conversational avatars, including Emma and Nora.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Seattle",
            addressRegion: "WA",
            addressCountry: "US",
          },
          founder: [
            { "@type": "Person", name: "Fangchang Ma", jobTitle: "CEO" },
            { "@type": "Person", name: "Edward Zhang" },
            { "@type": "Person", name: "Karren Yang" },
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
            <span className="text-ink">Who owns Nuance Labs</span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
            Who owns Nuance Labs? Owner, founders and investors
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Nuance Labs is a privately held Seattle company. It was founded by{" "}
            <strong className="text-ink">Fangchang Ma</strong>, its CEO, together
            with <strong className="text-ink">Edward Zhang</strong> and{" "}
            <strong className="text-ink">Karren Yang</strong>, and it is backed by{" "}
            <strong className="text-ink">Lightspeed</strong> and{" "}
            <strong className="text-ink">Accel</strong>, who invested $50M in its
            Series A. It is not owned by Microsoft — that is a different company
            with a nearly identical name.
          </p>
          <p className="mt-4 text-sm text-muted">
            By{" "}
            <Link
              href={author.path}
              className="font-semibold text-ink underline underline-offset-4"
            >
              {author.name}
            </Link>{" "}
            · Company details checked {site.verified}
          </p>
        </header>

        <section className="wrap pb-14">
          <div className="grid gap-6 md:grid-cols-3">
            {shortAnswers.map((s) => (
              <div key={s.label} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {s.label}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed">{s.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-white/60">
          <div className="wrap py-14">
            <h2 className="font-display text-3xl">The founders</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Three co-founders, with Ma as the one who speaks for the company in
              public.
            </p>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {founders.map((f) => (
                <div key={f.name} className="border-t border-line pt-4">
                  <dt className="font-display text-xl">{f.name}</dt>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    {f.role}
                  </p>
                  <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                    {f.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap py-14">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">The investors</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Nuance Labs raised a{" "}
                <strong className="text-ink">$50M Series A</strong> from{" "}
                <strong className="text-ink">Lightspeed</strong> and{" "}
                <strong className="text-ink">Accel</strong>. Both are venture
                firms, so ownership here means equity in a private company — not
                a parent corporation sitting above it.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                In practice that makes &ldquo;who owns Nuance Labs&rdquo; a
                two-part answer: the founders hold it operationally, the venture
                investors hold a financial stake, and neither has a public
                shareholding percentage you can look up.
              </p>
            </div>

            <div className="card p-6">
              <h2 className="font-display text-2xl">What is not public</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                A private company only discloses what it wants to. We are not
                going to fill those gaps with estimates:
              </p>
              <ul className="mt-4 space-y-2.5">
                {notPublic.map((line) => (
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
          </div>
        </section>

        <section className="border-y border-line bg-white/60">
          <div className="wrap py-14">
            <h2 className="font-display text-3xl">
              Two companies named Nuance
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              This is the part that keeps confusing people — including anyone
              who searches &ldquo;nuance labs owner&rdquo; and lands on Microsoft
              press releases. Both companies work with voice. They are otherwise
              unrelated.
            </p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-ink/[0.15]">
                    <th className="w-40 py-3 pr-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      &nbsp;
                    </th>
                    <th className="py-3 pr-6 font-display text-lg">Nuance Labs</th>
                    <th className="py-3 font-display text-lg">
                      Nuance Communications
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-b border-line align-top">
                      <th className="py-4 pr-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                        {row.label}
                      </th>
                      <td className="py-4 pr-6 text-muted">{row.labs}</td>
                      <td className="py-4 text-muted">{row.comms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
              Microsoft agreed to buy Nuance Communications in April 2021 and
              completed the acquisition in March 2022. Nuance Labs — the company
              behind the avatars on this site — was not part of that deal, has
              never been owned by Microsoft, and still runs its own site at
              nuancelabs.ai.
            </p>
          </div>
        </section>

        <section className="wrap py-14">
          <div className="card p-6">
            <h2 className="font-display text-2xl">How we know this</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Company details on this page come from Nuance Labs&apos; own
              materials and the public funding announcements around its Series A
              — not from an avatar session. We have not interviewed the founders
              or the investors, and we have not been given any private
              information. Where a figure is not published, the page says so
              instead of guessing.
            </p>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="wrap py-14">
            <h2 className="font-display text-3xl">Next: the actual avatars</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Ownership is the easy part. What Emma and Nora are like in a real
              conversation is in these pages — every quote recorded by us on{" "}
              {site.verified}.
            </p>
            <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-3">
              <li className="border-t border-line pt-3">
                <Link
                  href="/emma"
                  className="text-[15px] font-semibold underline underline-offset-4"
                >
                  Emma AI — the full review
                </Link>
              </li>
              <li className="border-t border-line pt-3">
                <Link
                  href="/nora"
                  className="text-[15px] font-semibold underline underline-offset-4"
                >
                  Nora AI — the full review
                </Link>
              </li>
              <li className="border-t border-line pt-3">
                <Link
                  href="/nuance-labs-access"
                  className="text-[15px] font-semibold underline underline-offset-4"
                >
                  Nuance Labs access — confirmed entry points
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="border-t border-line bg-white/60">
          <div className="wrap py-14">
            <div className="narrow">
              <h2 className="font-display text-3xl">Ownership questions</h2>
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

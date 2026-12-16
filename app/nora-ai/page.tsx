import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { nora } from "@/lib/content";
import { author, links, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Nora AI: Nuance Labs' Unlisted Second Avatar | AI Avatar Review",
  description:
    "Nora AI is Nuance Labs' second real-time avatar and the one with no public page of her own. What she is, where to find her, what she actually said, and how she differs from Emma.",
  path: "/nora-ai",
  image: "/nora.png",
});

const facts = [
  { label: "Name", value: "Nora" },
  { label: "Built by", value: "Nuance Labs, Seattle" },
  { label: "What it is", value: "A generated face and voice that talks with you live" },
  { label: "Official page", value: "None — she loads inside app.nuancelabs.ai" },
  { label: "Languages", value: "English only" },
  { label: "Memory", value: "Remembers what you tell her between sessions" },
  { label: "Price", value: "Not published as of December 15, 2026" },
  { label: "Status", value: "Research preview" },
];

const faq = [
  {
    q: "Does Nora AI have her own website?",
    a: "No. Emma has a standalone page at emma.nuancelabs.ai; Nora does not. As of December 15, 2026 she is only reachable inside the preview app at app.nuancelabs.ai, and Nuance Labs has published no persona write-up for her.",
  },
  {
    q: "What is Nora AI like?",
    a: "Calmer than Emma. She opens by asking about the room behind you — the shelf, the books, the boxes — then moves to pets and weather. She tells a story if you go quiet, and she pushes back when a session turns into a job interview.",
  },
  {
    q: "Is Nora AI the same as Emma?",
    a: "Same lab and same delivery, different personality and a different face. They describe each other accurately but say they have never spoken. You can see the full comparison on the Emma vs Nora page.",
  },
  {
    q: "Is Nora AI free to use?",
    a: "Unconfirmed. There is no public pricing or quota page, and we have not completed a signup. Everything about limits, session length and country availability is still open.",
  },
];

export default function NoraAiPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Nora AI: Nuance Labs' unlisted second avatar",
          description:
            "A plain-language explainer on Nora AI, the second real-time avatar from Nuance Labs, and why she has no official page.",
          image: `${site.url}/nora.png`,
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
          mainEntityOfPage: `${site.url}/nora-ai`,
          about: {
            "@type": "SoftwareApplication",
            name: "Nora",
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Web",
            publisher: { "@type": "Organization", name: "Nuance Labs" },
          },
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
            <span className="text-ink">Nora AI</span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
            Nora AI: the second avatar Nuance Labs never launched a page for
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Nora AI is Nuance Labs&apos; second real-time conversational avatar.
            Emma got a launch article and her own subdomain; Nora got neither. She
            exists, she talks, and everything written about her so far comes from
            people who happened to open the preview app — including us. All eight
            verbatim answers are in{" "}
            <Link
              href="/nora"
              className="font-semibold text-ink underline underline-offset-4"
            >
              the full Nora review
            </Link>
            .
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
          <h2 className="font-display text-2xl">Nora AI at a glance</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-y border-line bg-white/60">
          <div className="wrap py-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl">
                Why there is almost nothing about her
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Nuance Labs published &ldquo;Meet Emma, the First Nuplex
                Persona&rdquo; on 9 November 2026. There is no equivalent article
                for Nora, no subdomain, and no persona description anywhere on the
                official site. The homepage links &ldquo;Meet Emma&rdquo; and
                &ldquo;Get the API&rdquo; — nothing for Nora.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                That is why searching for her name returns clips and opinion
                threads rather than documentation. Everything a visitor wants to
                know — what she is like, whether she remembers you, what she will
                not do — has to come from a real session. We recorded one on{" "}
                {site.verified}.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap py-14">
          <h2 className="font-display text-3xl">What she sounds like</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            Three answers from our own session, quoted as spoken. The other five,
            plus the small moments between questions, are in the{" "}
            <Link href="/nora" className="underline underline-offset-4">
              Nora review
            </Link>
            .
          </p>
          <div className="mt-8 space-y-6">
            {nora.questions.slice(0, 3).map((item) => (
              <blockquote
                key={item.question}
                className="border-l-2 border-ink pl-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {item.question}
                </p>
                <p className="mt-2 font-display text-xl leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="wrap pb-14">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <h2 className="font-display text-2xl">How to reach her</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                There is no Nora subdomain. Open the{" "}
                <a
                  href={links.app}
                  className="font-semibold text-ink underline underline-offset-4"
                >
                  preview app
                </a>{" "}
                at app.nuancelabs.ai and switch persona inside it. Both of our
                sessions with her ran there, not on Emma&apos;s page.
              </p>
              <Link
                href="/nuance-labs-access"
                className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Every confirmed entry point →
              </Link>
            </div>

            <div className="card p-6">
              <h2 className="font-display text-2xl">Nora or Emma?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Pick Nora if you want a slower conversation that can survive
                silence. Pick Emma if you want to be asked questions back and
                want quick follow-ups.
              </p>
              <Link
                href="/emma-vs-nora"
                className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Emma vs Nora, side by side →
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white/60">
          <div className="wrap py-14">
            <div className="narrow">
              <h2 className="font-display text-3xl">Nora AI questions</h2>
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

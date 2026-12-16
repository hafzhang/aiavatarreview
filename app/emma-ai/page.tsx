import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { emma } from "@/lib/content";
import { author, links, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Emma AI: What Nuance Labs' Emma Really Is | AI Avatar Review",
  description:
    "Emma AI is a real-time talking avatar built by Nuance Labs in Seattle — not a chatbot and not a recording. What she is, who makes her, what she costs, and how to actually talk to her.",
  path: "/emma-ai",
  image: "/emma.png",
});

const facts = [
  { label: "Name", value: "Emma (marketed as the first “Nuplex persona”)" },
  { label: "Built by", value: "Nuance Labs, Seattle — not Nuance Communications" },
  { label: "What it is", value: "A generated face and voice that talks with you live" },
  { label: "Public page", value: "emma.nuancelabs.ai" },
  { label: "Languages", value: "English only" },
  { label: "Memory", value: "Remembers what you tell her between sessions" },
  { label: "Price", value: "Not published as of December 15, 2026" },
  { label: "Status", value: "Research preview" },
];

const faq = [
  {
    q: "Is Emma AI a chatbot?",
    a: "No. A chatbot returns text. Emma returns a moving face and a spoken voice in real time, and she reacts while you are still talking — you can interrupt her and she stops. That full-duplex behaviour is the part that is hard to fake.",
  },
  {
    q: "Is Emma AI free?",
    a: "Unconfirmed. No pricing page is public as of December 15, 2026, and neither emma.nuancelabs.ai nor the preview app lists a plan or quota. We have not completed a signup, so we cannot say whether it is free, metered, or invite-only.",
  },
  {
    q: "Is Emma AI the same company as Nuance Communications?",
    a: "No. Microsoft agreed to buy Nuance Communications, the Dragon dictation company, in April 2021 and completed the deal in March 2022. Nuance Labs at nuancelabs.ai is a separate and much newer Seattle team, owned by its founders and two venture firms. The name overlap is the single most common confusion around this product.",
  },
  {
    q: "Does Emma AI speak Chinese or any language besides English?",
    a: "No. Asked directly, she answered: “Just English. Yeah, English only. Everything else just comes through as noise to me.” Non-English input is not translated by the persona.",
  },
  {
    q: "Can Emma remember a previous conversation?",
    a: "Yes, within limits. She referred back to an earlier session unprompted, and described the memory as thin when the earlier conversation had been short: “Last time we talked was pretty short though, so there's not much to go on yet.”",
  },
];

export default function EmmaAiPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Emma AI: what Nuance Labs' Emma really is",
          description:
            "A plain-language explainer on Emma AI, the real-time avatar built by Nuance Labs — what she is, who makes her, and how to talk to her.",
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
          mainEntityOfPage: `${site.url}/emma-ai`,
          about: {
            "@type": "SoftwareApplication",
            name: "Emma",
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
            <span className="text-ink">Emma AI</span>
          </nav>

          <h1 className="mt-6 max-w-3xl font-display text-[2.25rem] leading-[1.1] md:text-[3.25rem]">
            Emma AI: what Nuance Labs&apos; Emma really is
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Emma AI is a real-time conversational avatar: a generated face with a
            generated voice, built by Nuance Labs in Seattle, that holds a spoken
            conversation with you and answers in about four seconds. She is not a
            chatbot, not a looping video and not a voice clone. This page is the
            short version — the personality notes and all eight verbatim answers
            live in{" "}
            <Link
              href="/emma"
              className="font-semibold text-ink underline underline-offset-4"
            >
              the full Emma review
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
          <h2 className="font-display text-2xl">Emma AI at a glance</h2>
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
                The name is doing a lot of work
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                &ldquo;Emma AI&rdquo; is not a product name Nuance Labs uses
                officially — it is what people type after seeing a clip. Three
                different things get called Emma, and only one of them is this:
              </p>
              <ul className="mt-6 space-y-4">
                <li className="border-t border-line pt-4 text-[15px] leading-relaxed">
                  <strong className="text-ink">Nuance Labs&apos; Emma</strong> —
                  a real-time audio-visual persona. A face that moves while it
                  speaks, a voice that stops when you talk over it. This is the
                  one on this site.
                </li>
                <li className="border-t border-line pt-4 text-[15px] leading-relaxed">
                  <strong className="text-ink">Nuance Communications</strong> —
                  the Dragon dictation company Microsoft bought, announced April
                  2021 and closed March 2022. Different company, similar name, no
                  connection to this Emma.
                </li>
                <li className="border-t border-line pt-4 text-[15px] leading-relaxed">
                  <strong className="text-ink">Unrelated assistants</strong> —
                  several voice products and marketing bots reuse the name Emma.
                  If you are looking for one of those, this page is not it; the
                  persona here is defined by the quotes below.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap py-14">
          <h2 className="font-display text-3xl">What she sounds like</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            Three answers from our own session, quoted as spoken. The full set of
            eight, with notes on how long each took to arrive, is in the{" "}
            <Link href="/emma" className="underline underline-offset-4">
              Emma review
            </Link>
            .
          </p>
          <div className="mt-8 space-y-6">
            {emma.questions.slice(0, 3).map((item) => (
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
              <h2 className="font-display text-2xl">How to talk to her</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Two entry points work today: her own page at{" "}
                <a
                  href={links.emma}
                  className="font-semibold text-ink underline underline-offset-4"
                >
                  emma.nuancelabs.ai
                </a>{" "}
                and the preview app at app.nuancelabs.ai, which loads both
                personas. There is no visible signup form on either.
              </p>
              <Link
                href="/nuance-labs-access"
                className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
              >
                What is confirmed about access →
              </Link>
            </div>

            <div className="card p-6">
              <h2 className="font-display text-2xl">Emma or Nora?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Same lab, same engine, different personality. Emma runs on food
                and follows up fast; Nora runs on animals and weather, listens
                longer and pushes back when a session turns into an interview.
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
              <h2 className="font-display text-3xl">Emma AI questions</h2>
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

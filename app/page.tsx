import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { emma, homeFaq, nora } from "@/lib/content";
import { links, pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Nuance Labs AI — Emma & Nora Avatars, Reviewed | AI Avatar Review",
  description:
    "Nuance Labs, a Seattle AI lab, ships two real-time talking avatars: Emma and Nora. Real conversation quotes, what each is like, how they differ, and where to try them.",
  path: "/",
  type: "website",
});

const personas = [emma, nora];

const features = [
  {
    title: "Full-duplex conversation",
    body: "You can talk over them and they stop. Neither avatar waits politely for you to finish before reacting.",
  },
  {
    title: "Generated face and voice",
    body: "Not a recording, not a lip-synced audio clip. The mouth, eyebrows and head movement track what is being said, live.",
  },
  {
    title: "Session memory",
    body: "Both remember what you told them. Emma referred back to an earlier conversation without being prompted.",
  },
  {
    title: "They read the room",
    body: "Nora asked about the bookshelf behind us before saying anything about herself. The camera feed is being used.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          inLanguage: "en",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      {/* Hero */}
      <section className="wrap pt-16 pb-14 md:pt-24 md:pb-20">
        <p className="tag">First-hand · verified {site.verified}</p>
        <h1 className="mt-6 max-w-4xl font-display text-[2.5rem] leading-[1.08] md:text-[3.75rem]">
          Nuance Labs&apos; avatars, Emma and Nora — what talking to them is
          actually like
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Two generated people with live voices and faces, built by a Seattle
          research lab. We recorded real sessions with both. Here is what they
          say, how they differ, and where to find them.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={links.emma}
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-80"
          >
            Talk to Emma ↗
          </a>
          <a
            href={links.app}
            className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold transition-colors hover:bg-line/40"
          >
            Open the preview app ↗
          </a>
          <Link
            href="/nuance-labs-access"
            className="px-2 py-3 text-sm font-medium text-muted underline underline-offset-4 hover:text-ink"
          >
            What&apos;s confirmed about access
          </Link>
        </div>
      </section>

      {/* Persona cards */}
      <section className="wrap pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {personas.map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="card group overflow-hidden transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(21,18,14,0.45)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-line/40">
                <Image
                  src={p.image}
                  alt={`${p.name}, a real-time avatar built by Nuance Labs`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={p.slug === "emma"}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl">{p.name}</h2>
                  <span className="tag">{p.interest}</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {p.tagline}
                </p>
                <span className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">
                  Read the {p.name} notes →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* More reading */}
      <section className="wrap pb-20">
        <h2 className="font-display text-2xl">Go deeper</h2>
        <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {[
            { href: "/emma-ai", label: "Emma AI — what it is, in one page" },
            {
              href: "/nora-ai",
              label: "Nora AI — the avatar with no official page",
            },
            { href: "/emma-vs-nora", label: "Emma vs Nora — the full comparison" },
            {
              href: "/nuance-labs-access",
              label: "Nuance Labs access — confirmed entry points",
            },
            {
              href: "/who-owns-nuance-labs",
              label: "Who owns Nuance Labs — founders and investors",
            },
          ].map((l) => (
            <li key={l.href} className="border-t border-line pt-3">
              <Link
                href={l.href}
                className="text-[15px] font-semibold underline underline-offset-4"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* About + Microsoft callout */}
      <section className="border-y border-line bg-white/60">
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <h2 className="font-display text-3xl">What Nuance Labs is</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              A small AI research company in Seattle building &ldquo;real-time
              audio visual&rdquo; people — avatars that see through your
              camera, hear you live, and answer in their own voice while their
              face moves with the sentence. Two are public:{" "}
              <strong className="text-ink">Emma</strong>, who is about food and
              people&apos;s stories, and <strong className="text-ink">Nora</strong>,
              who is about animals, pets and weather.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              The product is in research preview. Nuance Labs published its
              first persona write-up, &ldquo;Meet Emma, the First Nuplex
              Persona&rdquo;, on 9 November 2026. There is no equivalent article
              for Nora, and no comparison of the two anywhere — which is the gap
              this site fills.
            </p>
          </div>

          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Common mix-up
            </p>
            <h3 className="mt-2 font-display text-xl">
              Is Nuance Labs part of Microsoft?
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              No. Microsoft agreed to buy{" "}
              <em>Nuance Communications</em> — the dictation and
              speech-recognition company behind Dragon — in April 2021 and
              completed the deal in March 2022. Nuance Labs, at nuancelabs.ai,
              is a different and much newer outfit, owned by its founders and
              two venture firms. Same word, unrelated team.{" "}
              <Link href="/who-owns-nuance-labs" className="underline underline-offset-4">
                Who owns Nuance Labs
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="wrap py-16 md:py-20">
        <h2 className="font-display text-3xl">What the product actually does</h2>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="border-t border-line pt-5">
              <h3 className="font-display text-lg">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {f.body}
              </p>
            </div>
          ))}
        </div>
        <p className="tbd mt-8 max-w-2xl">
          Latency, uptime and quota numbers are not published by Nuance Labs.
          We have not been able to sign in to measure them yet, so this page
          does not quote any.
        </p>
      </section>

      {/* FAQ */}
      <section className="wrap pb-20">
        <div className="narrow">
          <h2 className="font-display text-3xl">Questions people actually ask</h2>
          <p className="mt-3 text-[15px] text-muted">
            Verified against the official pages on {site.verified}.
          </p>
          <div className="mt-8">
            <FaqList items={homeFaq} />
          </div>
        </div>
      </section>
    </>
  );
}

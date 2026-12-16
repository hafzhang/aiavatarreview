import Link from "next/link";
import { links, site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-[15px] font-semibold">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              An independent record of conversations with Nuance Labs&apos;
              avatars. Not affiliated with Nuance Labs or Nuance
              Communications. Every quote on this site comes from a session we
              recorded ourselves.
            </p>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              On this site
            </p>
            <ul className="space-y-2">
              <li>
                <Link className="hover:underline" href="/emma">
                  Emma
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/nora">
                  Nora
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/emma-vs-nora">
                  Emma vs Nora
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/emma-ai">
                  Emma AI
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/nora-ai">
                  Nora AI
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/who-owns-nuance-labs">
                  Who owns Nuance Labs
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/nuance-labs-access">
                  Nuance Labs access
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/author/haf-zhang">
                  How we test
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Official links
            </p>
            <ul className="space-y-2">
              <li>
                <a className="hover:underline" href={links.emma}>
                  emma.nuancelabs.ai
                </a>
              </li>
              <li>
                <a className="hover:underline" href={links.app}>
                  app.nuancelabs.ai
                </a>
              </li>
              <li>
                <a className="hover:underline" href={links.platform}>
                  platform.nuancelabs.ai
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-xs text-muted">
          Last verified {site.verified}. Conversation recorded{" "}
          {site.updated}.
        </p>
      </div>
    </footer>
  );
}

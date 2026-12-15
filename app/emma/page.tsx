import type { Metadata } from "next";
import PersonaPage from "@/components/PersonaPage";
import { emma, nora } from "@/lib/content";

export const metadata: Metadata = {
  title: "Talk to Emma — Nuance Labs Emma Avatar Reviewed",
  description:
    "What is Emma from Nuance Labs actually like? Eight real questions and her verbatim answers, how she opens a conversation, what she refuses to fake, and how she differs from Nora.",
  alternates: { canonical: "/emma" },
  openGraph: {
    title: "Talk to Emma — Nuance Labs Emma Avatar Reviewed",
    description:
      "Real quotes from a live session with Emma: her personality, her food obsession, her memory, and the things she will not do.",
    url: "/emma",
    images: ["/emma.png"],
  },
};

export default function EmmaRoute() {
  return <PersonaPage persona={emma} other={nora} />;
}

import type { Metadata } from "next";
import PersonaPage from "@/components/PersonaPage";
import { emma, nora } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nora AI — Nuance Labs' Second Avatar, Reviewed First-hand",
  description:
    "Nora is Nuance Labs' second conversational avatar and has no official page anywhere. Eight questions and her verbatim answers, her personality, and how she differs from Emma.",
  alternates: { canonical: "/nora" },
  openGraph: {
    title: "Nora AI — Nuance Labs' Second Avatar, Reviewed First-hand",
    description:
      "No official Nora page exists. Here is what she actually said in a live session — about pets, storms, being an AI, and the trouble with being interviewed.",
    url: "/nora",
    images: ["/nora.png"],
  },
};

export default function NoraRoute() {
  return <PersonaPage persona={nora} other={emma} />;
}

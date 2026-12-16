import PersonaPage from "@/components/PersonaPage";
import { emma, nora } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Nora AI — Nuance Labs' Unlisted Second Avatar, Tested | AI Avatar Review",
  description:
    "Nora AI is Nuance Labs' second conversational avatar and has no official page anywhere. Eight questions, her verbatim answers about pets and storms, and how she differs from Emma.",
  path: "/nora",
  image: "/nora.png",
});

export default function NoraRoute() {
  return <PersonaPage persona={nora} other={emma} />;
}

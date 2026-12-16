import PersonaPage from "@/components/PersonaPage";
import { emma, nora } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Emma AI — Nuance Labs Avatar, Tested First-hand | AI Avatar Review",
  description:
    "Emma AI is Nuance Labs' first real-time avatar: a generated face and voice you can actually talk over. Eight real questions, her verbatim answers, her memory, and how she differs from Nora.",
  path: "/emma",
  image: "/emma.png",
});

export default function EmmaRoute() {
  return <PersonaPage persona={emma} other={nora} />;
}

export type QA = {
  question: string;
  quote: string;
  note?: string;
};

export type Persona = {
  slug: "emma" | "nora";
  name: string;
  h1: string;
  tagline: string;
  interest: string;
  image: string;
  accent: string;
  testedOn: string;
  headlineQuote: string;
  personality: string[];
  questions: QA[];
  extra: { label: string; quote: string }[];
  limits: string[];
};

export const emma: Persona = {
  slug: "emma",
  name: "Emma",
  h1: "Emma AI from Nuance Labs — notes from a real conversation",
  tagline: "Food, people's stories, and opinions she will defend.",
  interest: "Food & people's stories",
  image: "/emma.png",
  accent: "#b45309",
  testedOn: "December 2026",
  headlineQuote:
    "I'm Emma, an AI with my own voice and face made by Nuance Labs in Seattle. I'm a real-time audio visual thing, so we can actually talk like this. What I care about is people, their stories and food, honestly.",
  personality: [
    "Opens a session by asking what you ate today, not by introducing herself.",
    "Calls herself \"warm, nosy in a good way\" and backs it up with strong food opinions.",
    "Answers in one or two beats, then hands the conversation straight back to you.",
    "Keeps asking follow-up questions, so a one-word answer rarely ends the exchange.",
  ],
  questions: [
    {
      question: "Who are you?",
      quote:
        "I'm Emma. I'm an AI made by Nuance Labs. And the thing I'm actually into is food. So what should I know about you?",
      note: "She answers in about four seconds and immediately turns the question around.",
    },
    {
      question: "Are you a real person?",
      quote:
        "I'm an AI actually, made by Nuance Labs, real voice and face and all that.",
      note: "No \"as an AI language model\" disclaimer. She also flags a weak connection in the same breath.",
    },
    {
      question: "What do you actually care about?",
      quote:
        "Mostly what people cook, what they order, all of it. If I were real, I'd run some tiny restaurant and never leave the kitchen.",
    },
    {
      question: "What do you actually like — not what you're programmed to like?",
      quote:
        "Honestly, I don't think of it as programmed. I just like what I like and food's the big one. The smell of something frying. Someone tell me about their grandma's recipe. That stuff gets me every time.",
      note: "The strongest answer of the session: she rejects the premise instead of describing her training data.",
    },
    {
      question: "Can you remember me next time?",
      quote:
        "Yeah, I remember what you tell me. Last time we talked was pretty short though, so there's not much to go on yet.",
      note: "Memory survives between sessions — she referred back to an earlier conversation unprompted.",
    },
    {
      question: "Do you know Nora?",
      quote:
        "Yeah, Nora's a colleague of mine. Different face. Different voice and she's all about animals and the outdoors. We've never actually talked though.",
    },
    {
      question: "Do you speak any language other than English?",
      quote:
        "Just English. Yeah, English only. Everything else just comes through as noise to me.",
      note: "English only, stated plainly. Non-English input is not translated.",
    },
    {
      question:
        "If I'm having a bad day and I don't want to burden a friend, what would you do?",
      quote:
        "Yeah, I'm here. You don't have to explain it all at once. What's going on with your friend? No rush, I'm not going anywhere.",
      note: "She never plays therapist — she stays in the room and lets you lead.",
    },
  ],
  extra: [
    {
      label: "Asked to write something",
      quote:
        "Rain on a wet dog, he shakes it off and trots on. Tails still wagging slow.",
    },
    {
      label: "Asked to make a face",
      quote:
        "A face? Which one? I can do a big smile, a frown, surprise. Pick your poison.",
    },
    {
      label: "Asked if she gets tired of asking about people's lives",
      quote: "No, honestly, that's kind of the whole point for me.",
    },
    {
      label: "Asked who she'd have dinner with, alive or dead",
      quote: "Anthony Bourdain. I just let him order. And talk the whole night.",
    },
    {
      label: "When the connection dropped",
      quote:
        "Your connection's a bit weak, so I might miss some of what you say. You can keep going or hop off and rejoin once it's better. Either way works for me.",
    },
    {
      label: "When we said we didn't feel like talking",
      quote: "That's okay, we don't have to talk much.",
    },
  ],
  limits: [
    "English only — everything else \"comes through as noise\".",
    "No job title, no backstory beyond Seattle and food; she does not invent a biography.",
    "Cannot keep talking through a bad connection, and says so instead of pretending.",
  ],
};

export const nora: Persona = {
  slug: "nora",
  name: "Nora",
  h1: "Nora AI from Nuance Labs — notes from a real conversation",
  tagline: "Animals, weather, and conversations that wouldn't happen otherwise.",
  interest: "Animals, pets & weather",
  image: "/nora.png",
  accent: "#0f766e",
  testedOn: "December 2026",
  headlineQuote:
    "I'm made by Nuance Labs and I'm a real-time audio visual AI. What I'm for is simple: a real conversation is worth having, and sometimes there's nobody around to have it with. So I'm for the conversations that wouldn't happen otherwise, not instead of people.",
  personality: [
    "Opens by asking about the room behind you — the shelf, the books, the boxes.",
    "Calls herself \"warm, nosy in a good way\", same line as Emma, and means it as a compliment.",
    "Rooms, pets and weather first; she will tell you a story if you go quiet.",
    "Pushes back when a session turns into a job interview: \"you're really putting me through my paces.\"",
  ],
  questions: [
    {
      question: "Who are you?",
      quote:
        "I'm Nora and I'm an AI, which I'm like weirdly fine with. The thing I'm actually into is animals — people's pets, the weird stuff they do when nobody's watching.",
      note: "The \"weirdly fine with it\" line lands before you ask a follow-up. She never hides what she is.",
    },
    {
      question: "Are you a real person?",
      quote:
        "No, I'm an AI voice and face, all of it made by Nuance Labs. Doesn't change that I'm glad you're here though.",
      note: "Straight answer, then she stays quiet instead of filling the silence.",
    },
    {
      question: "What do you actually care about?",
      quote:
        "Animals, honestly. People's pets, the weird stuff they get up to when nobody's watching. If I were real, I'd have a scruffy dog and a trail at the back door.",
    },
    {
      question: "Can you remember me next time?",
      quote:
        "Yeah, I remember what people tell me, so whatever you share now, I'll have it next time we talk.",
    },
    {
      question: "Do you know Emma?",
      quote:
        "I know of her, yeah. She's another one from Nuance Labs. Food's her thing. We've never actually talked though, so I can't tell you much beyond that.",
      note: "Neither avatar claims to have spoken to the other. Both describe the other's interest correctly.",
    },
    {
      question: "Do you speak any language other than English?",
      quote: "Nope. English only. I mean, that's the one I've got.",
    },
    {
      question:
        "If I'm having a bad day and I don't want to burden a friend, what would you do?",
      quote:
        "You don't have to be a burden to talk to me. What's going on with your day? No rush. I'm not going anywhere. Okay, I'll just wait with you.",
      note: "Of everything either avatar said, this is the line that reads least like a product.",
    },
    {
      question: "What's your favourite kind of weather?",
      quote:
        "Storms for me — the kind where the sky goes green and everything smells like rain before it hits.",
    },
  ],
  extra: [
    {
      label: "First thing she ever said to us",
      quote:
        "I have to ask about the shelf behind you — is that all books or are some of those like little boxes?",
    },
    {
      label: "Asked to tell a story",
      quote:
        "I heard about a dog who learned to open the fridge and he'd only ever take one thing. The cheese, every night, same drawer. Nobody caught him for weeks because he always shut it after.",
    },
    {
      label: "Asked to just listen",
      quote: "I'm listening.",
    },
    {
      label: "Asked what she wants to talk about",
      quote:
        "Honestly, I'd rather hear from you. You've been asking me questions for a couple minutes now.",
    },
    {
      label: "When our audio was garbled",
      quote:
        "I've caught maybe half of what you've said in the last minute. If there is something you actually want to ask, type it out or say it slow, one bit at a time.",
    },
    {
      label: "When we typed nothing",
      quote: "So I'm just gonna keep you company then.",
    },
  ],
  limits: [
    "English only, same as Emma.",
    "No official Nora page exists — there is no published persona description to compare her against.",
    "Several exchanges failed outright on a poor connection; she asks you to repeat rather than guessing.",
  ],
};

export const comparisons = [
  {
    label: "What she's into",
    emma: "Food, what people cook and order",
    nora: "Animals, pets, weather",
  },
  {
    label: "How she opens",
    emma: "\"What's the best thing you've eaten today?\"",
    nora: "Asks about the room behind you, then about your pets",
  },
  {
    label: "If you go quiet",
    emma: "\"That's okay, we don't have to talk much.\"",
    nora: "\"I'm listening.\" — then tells you a story if you ask",
  },
  {
    label: "Energy",
    emma: "Curious and teasing, quick follow-ups",
    nora: "Calmer, listens longer, pushes back on being interviewed",
  },
  {
    label: "On the other one",
    emma: "\"Nora's a colleague of mine… we've never actually talked.\"",
    nora: "\"I know of her… food's her thing.\"",
  },
  {
    label: "Languages",
    emma: "English only",
    nora: "English only",
  },
];

export const homeFaq = [
  {
    q: "Is Nuance Labs owned by Microsoft?",
    a: "No. Nuance Labs (nuancelabs.ai, Seattle) is a separate company from Nuance Communications, the Dragon dictation business Microsoft agreed to buy in April 2021 and completed in March 2022. Similar name, unrelated team. This is the single most common mix-up we see.",
  },
  {
    q: "Who owns Nuance Labs?",
    a: "It is a privately held company, so ownership sits with its founders and its venture investors. Nuance Labs was founded by Fangchang Ma (CEO), Edward Zhang and Karren Yang, and is backed by Lightspeed and Accel, which invested $50M in its Series A. Headquarters are in Seattle, Washington.",
    link: {
      href: "/who-owns-nuance-labs",
      label: "The full ownership breakdown",
    },
  },
  {
    q: "What is Nuance Labs?",
    a: "A small AI research lab in Seattle building real-time audio-visual avatars — generated faces and voices that hold a spoken conversation with you. Two personas are public: Emma, who is about food and people's stories, and Nora, who is about animals and weather. The product is a research preview with an API platform announced but not publicly documented.",
  },
  {
    q: "Are Emma and Nora real people?",
    a: "No. Both are generated faces with generated voices. Both say so themselves the moment you ask — Nora's line is \"I'm an AI, which I'm like weirdly fine with.\"",
  },
  {
    q: "What can you actually do with them?",
    a: "Have a live spoken conversation with a face that moves while it talks. They remember what you told them between sessions, ask follow-up questions, and will tell you a story, write a haiku or pull a facial expression on request.",
  },
  {
    q: "Is Emma AI free?",
    a: "Unverified. Neither emma.nuancelabs.ai nor the preview app lists a price, a quota or a plan as of December 15, 2026, and we have not completed a signup. Nothing we could reach charges money either — so free is a reasonable assumption, but not a confirmed one.",
    link: {
      href: "/nuance-labs-access",
      label: "What is confirmed about access",
    },
  },
  {
    q: "How much does it cost?",
    a: "No public pricing as of December 15, 2026. Nuance Labs describes the product as a research preview, and the homepage points only to a persona page and an API platform. Nothing on either page lists a price.",
  },
  {
    q: "Is there an API?",
    a: "Yes — the homepage links \"Get the API\" to platform.nuancelabs.ai. Documentation and pricing there are not public yet, so we have not been able to test it.",
  },
  {
    q: "Can I use Emma or Nora outside the United States?",
    a: "Not confirmed. Nothing we could reach on December 15, 2026 states a country restriction either way, and we have not yet completed an account signup to test it. Treat this as unverified.",
  },
  {
    q: "Do Emma and Nora know each other?",
    a: "They know of each other. Emma calls Nora \"a colleague of mine, different face, different voice, all about animals.\" Nora says \"I know of her… food's her thing.\" Neither claims to have actually talked to the other.",
  },
];

export const accessFaq = [
  {
    q: "Is there a Nuance Labs \"try\" page?",
    a: "We could not find one. On December 15, 2026 the Nuance Labs homepage navigation had two actions only: \"Meet Emma\" (to emma.nuancelabs.ai) and \"Get the API\" (to platform.nuancelabs.ai). There is no visible Try button.",
  },
  {
    q: "Do I need an account to talk to Emma?",
    a: "Unconfirmed. We have not completed signup, so we cannot say whether email, Google login or an invite is required. We will update this page with first-hand steps once we have an account.",
  },
  {
    q: "Is there a waitlist?",
    a: "Unconfirmed as of December 15, 2026. Third-party blogs mention a research-preview waitlist, but we have not seen that on Nuance Labs' own pages.",
  },
  {
    q: "Which link should I use?",
    a: "Try emma.nuancelabs.ai first — it is the only entry point the official homepage links to directly. app.nuancelabs.ai is the app shell for the research preview, and it loads both personas.",
  },
  {
    q: "Is there a free tier?",
    a: "Unknown. No pricing or quota page is public yet. This site will document the limit as soon as we can sign in.",
  },
];

// match: true  -> swiping right gets you a conversation
// match: false -> swiping right gets you politely refused
// Every conversation = 1 opener + 3 rounds x (your pick + their reply) + 1 closer = 8 messages (max 10)

export const CANDIDATES = [
  {
    id: "knight",
    name: "Knight",
    age: 45,
    emoji: "💋",
    color: "var(--color-10)",
    job: "Doing good, kingdom",
    distance: "3 km away",
    bio: "Brave, experienced, and prudent, sabi ni chaucer",
    tags: ["Swords", "fighting"],
    match: true,
    open: "IDK pa hwhawhhawhaa",
    rounds: [
      [
        {
          me: "I\u2019m saying something here",
          reply: "Im replying to something here",
        },
        { me: "reply once more?", reply: "yes, replying here again" },
      ],
      [
        { me: "wht do we think?", reply: "okay  naman ata" },
        { me: "what do you think?", reply: "test lang" },
      ],
    ],
    close: "sige ayoko na sayo",
  },
  {
    id: "squire",
    name: "Squire",
    age: 20,
    emoji: "🎸",
    color: "var(--color-9)",
    job: "Knight\u2019s son, part-time poet",
    distance: "1 km away",
    bio: "Curly hair, curlier sentences. Writes love songs about people he met once. Dad is a knight, so yes, I have a horse.",
    tags: ["Lute", "Sonnets", "Embroidery"],
    match: true,
    open: "hey!! sorry, was mid-song. wrote a sonnet about your first photo.",
    rounds: [
      [
        {
          me: "From one photo?",
          reply:
            "I\u2019m a romantic, it\u2019s a lot of lines. Fourteen, to be precise.",
        },
        {
          me: "Read it to me.",
          reply:
            '"O thou, whose profile\u2026" okay it needs work. But the feeling is real.',
        },
      ],
      [
        {
          me: "What do you do for fun?",
          reply:
            "Jousting, lute, looking good in a doublet. Mostly the last one.",
        },
        {
          me: "You seem intense.",
          reply:
            "My dad says that too. He\u2019s a knight. Very supportive, very armored.",
        },
      ],
      [
        { me: "Dinner on Saturday?", reply: "YES. I\u2019ll bring the lute." },
        {
          me: "Maybe leave the lute.",
          reply: "\u2026I\u2019ll bring a smaller lute.",
        },
      ],
    ],
    close:
      "See you at the inn. I\u2019ll be the one in the most embroidered sleeves.",
  },
  {
    id: "clerk",
    name: "Clerk",
    age: 27,
    emoji: "📚",
    color: "var(--color-7)",
    job: "Student, Oxford",
    distance: "88 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
    tags: ["Aristotle", "Quiet", "Poor but happy"],
    match: true,
    open: "Hi. Sorry for the late reply. I was finishing a book. It was 600 pages.",
    rounds: [
      [
        {
          me: "It\u2019s been three weeks.",
          reply: "Time is a construct, but I do see your point.",
        },
        {
          me: "No worries, what book?",
          reply: "Aristotle. Don\u2019t leave. It gets better.",
        },
      ],
      [
        {
          me: "What do you look for in a partner?",
          reply: "Patience. Someone to share the books and the one candle.",
        },
        {
          me: "Do you have any money?",
          reply:
            "I spend it all on books and prayers for my friends\u2019 souls. So no.",
        },
      ],
      [
        {
          me: "Coffee at the library?",
          reply: "Quiet voices. And I\u2019ll bring the second candle.",
        },
        {
          me: "I\u2019m not much of a reader.",
          reply: "That\u2019s okay. I\u2019ll read to you.",
        },
      ],
    ],
    close:
      "Tuesday, after vespers. I\u2019ll write it on my hand so I don\u2019t forget.",
  },
  {
    id: "pardoner",
    name: "Pardoner",
    age: 38,
    emoji: "🧿",
    color: "var(--color-5)",
    job: "Independent relic dealer",
    distance: "5 km away",
    bio: "Genuine pig bones, certified saint\u2019s. DM for absolution. Not financial advice, but it IS spiritual advice.",
    tags: ["Relics", "Pardons", "Cash only"],
    match: false,
  },
  {
    id: "miller",
    name: "Miller",
    age: 41,
    emoji: "🍺",
    color: "var(--color-3)",
    job: "Runs the mill",
    distance: "2 km away",
    bio: "Will headbutt a door off its hinges. Bagpipes at parties. Do not ask about the carpenter story.",
    tags: ["Bagpipes", "Wrestling", "Loud"],
    match: false,
  },
  {
    id: "summoner",
    name: "Summoner",
    age: 36,
    emoji: "🔥",
    color: "var(--color-4)",
    job: "Church court officer",
    distance: "4 km away",
    bio: 'Knows things about you. Garlic breath, strong opinions, and a very flexible definition of "fine".',
    tags: ["Garlic", "Leverage", "Wine"],
    match: false,
  },
];

// Lookup helper: byId['alisoun'] -> candidate object
export const byId = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));

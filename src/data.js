// match: true  -> swiping right gets you a conversation
// match: false -> swiping right gets you politely refused
// Every conversation = 1 opener + 3 rounds x (your pick + their reply) + 1 closer = 8 messages (max 10)
const photos = import.meta.glob("./assets/set1/*.jpg", {
  eager: true,
  import: "default",
});

export const CANDIDATES = [
  {
    id: "knight",
    name: "Knight",
    color: "var(--color-10)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "wife",
    name: "Wife of Bath",
    color: "var(--color-9)",
    job: "insert 1, insert 2",
    distance: "1 km away",
    bio: "yes i am a wife.",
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
    id: "pardoner",
    name: "Pardoner",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "fiveworkers",
    name: "Five Craft Workers",
    color: "var(--color-3)",
    job: "Runs the mill",
    distance: "2 km away",
    bio: "Will headbutt a door off its hinges. Bagpipes at parties. Do not ask about the carpenter story.",
    tags: ["Bagpipes", "Wrestling", "Loud"],
    match: false,
  },
  {
    id: "squire",
    name: "Squire",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "reeve",
    name: "Reeve",
    color: "var(--color-3)",
    job: "Runs the mill",
    distance: "2 km away",
    bio: "Will headbutt a door off its hinges. Bagpipes at parties. Do not ask about the carpenter story.",
    tags: ["Bagpipes", "Wrestling", "Loud"],
    match: false,
  },
  {
    id: "clerk",
    name: "Clerk",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "manoflaw",
    name: "Man of Law",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "merchant",
    name: "Merchant",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
    bio: "pasok mga suki",
    tags: ["tag1", "tag2"],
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
    id: "physician",
    name: "Physician",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "canon",
    name: "Canon",
    color: "var(--color-4)",
    job: "Church court officer",
    distance: "4 km away",
    bio: 'Knows things about you. Garlic breath, strong opinions, and a very flexible definition of "fine".',
    tags: ["Garlic", "Leverage", "Wine"],
    match: false,
  },
  {
    id: "franklin",
    name: "Franklin",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
    id: "unsure",
    name: "Unsure",
    color: "var(--color-7)",
    job: "insert 1, insert 2",
    distance: "1 km away",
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
];

// Lookup helper: byId['knight'] -> candidate object
export const byId = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));
CANDIDATES.forEach((c) => {
  c.image = photos[`./assets/set1/${c.id}.jpg`];
});

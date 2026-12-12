const photos = import.meta.glob("./assets/set1/*.jpg", {
  eager: true,
  import: "default",
});

export const CANDIDATES = [
  {
    id: "knight",
    name: "Knight",
    color: "var(--color-10)",
    location: "1 km away",
    bio: "Brave, experienced, and prudent, sabi ni chaucer",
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
    location: "1 km away",
    bio: "yes i am a wife.",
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
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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
    location: "2 km away",
    bio: "Will headbutt a door off its hinges. Bagpipes at parties. Do not ask about the carpenter story.",
    match: false,
  },
  {
    id: "squire",
    name: "The Squire",
    age: "20",
    color: "var(--color-7)",
    location: "Diliman, QC",
    bio: "Curly hair (natural, I swear). I sing, play the flute, write poems, joust, draw, and dance, and I carve a mean roast at my father’s table. I’ve ridden out in Alabang, Parañaque, and Muntinlupa (even if I’m from QC) all to impress a lady (she’s not on this app, though, so here I am 😉). I sleep about as much as a nightingale, so midnight serenades are welcome.",
    lf: "Someone who appreciates a love song and a very embroidered coat.",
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
    location: "2 km away",
    bio: "Will headbutt a door off its hinges. Bagpipes at parties. Do not ask about the carpenter story.",
    match: false,
  },
  {
    id: "clerk",
    name: "Clerk",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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
    location: "1 km away",
    bio: "pasok mga suki",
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
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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
    location: "4 km away",
    bio: 'Knows things about you. Garlic breath, strong opinions, and a very flexible definition of "fine".',
    match: false,
  },
  {
    id: "franklin",
    name: "Franklin",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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
    location: "1 km away",
    bio: "Would rather be reading. Owns twenty books and one candle. Will reply eventually.",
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

const photos = import.meta.glob("./assets/set1/*.jpg", {
  eager: true,
  import: "default",
});

export const CANDIDATES = [
  {
    id: "squire",
    name: "The Squire",
    age: "20",
    color: "var(--color-7)",
    location: "Diliman, QC",
    bio: "Curly hair (natural, I swear). I sing, play the flute, write poems, joust, draw, and dance, and I carve a mean roast at my father’s table. I’ve ridden out in Alabang, Parañaque, and Muntinlupa (even if I’m from QC) all to impress a lady (she’s not on this app, though, so here I am 😉). I sleep about as much as a nightingale, so midnight serenades are welcome.",
    lf: "Someone who appreciates a love song and a very embroidered coat.",
    match: true,
    open: "Hail, fair match! I was just composing a song in your honor. It only has two verses so far, but the second rhymes beautifully with 'May.' How do you do?",
    rounds: [
      [
        {
          me: "A song already? You don't even know me.",
          reply: [
            "Ah, but love strikes first and asks questions at breakfast! Though I've been up all night, so I'm not sure it's breakfast yet.",
            "Tell me, what is your idea of a perfect first date? A joust? A midnight serenade? A feast where I carve the meat for you?",
          ],
        },
        {
          me: "Sing me the first verse",

          reply: [
            "Gladly! 'O gentle match, thy profile shines like...' and then I ran out of ideas, so I started over. I'm told the second verse is stronger.",
            "Tell me, what is your idea of a perfect first date? A joust? A midnight serenade? A feast where I carve the meat for you?",
          ],
        },
        {
          me: "Don't you ever sleep?",
          reply: [
            "Barely! I rest about as much as a nightingale.",
            "Tell me, what is your idea of a perfect first date? A joust? A midnight serenade? A feast where I carve the meat for you?",
          ],
        },
      ],
      [
        {
          me: "Honestly? Coffee and a quiet walk.",
          reply: [
            "A quiet walk! I shall bring the flute only for the quiet parts. I promise to be silent for at least four minutes. Perhaps five.",
          ],
        },
        {
          me: "A serenade sounds nice.",

          reply: [
            "Say no more! I know three songs, and one of them is almost finished. Moonlight, a balcony... I will find a balcony.",
          ],
        },
        {
          me: "Please don't joust on a first date.",
          reply: [
            "Not even a small one? A gentle joust? Very well. I'll leave my lance at home and bring only my charm, which is nearly as sharp.",
          ],
        },
      ],
    ],
    close:
      "I may be young, a little vain, and far too fond of embroidery, but I'd rather love too loudly than not at all. 💐",
  },
  {
    id: "wife",
    name: "The Wife of Bath",
    age: "50",
    color: "var(--color-9)",
    location: "Alabang, Muntinlupa",
    bio: "I’m a businesswoman and divorcee with five ex-husbands; I make money making clothes and love traveling the world. I’m from the south, but I will go anywhere for you (meeting you halfway in Makati or following you abroad). You don’t have to worry because I can show you everything I know about love 😉",
    lf: "Anyone who’s very loving, generous, adventurous – and most of all, loves to listen to me",
    match: true,
    open: [
      "Hey there, my dear! Fancy seeing you here! Looks like the red string of fate brought you to me 😉",
      "Are you DTF?",
    ],
    rounds: [
      [
        {
          me: "DTF?!",
          reply: ["DTF. Down To have some Fun!"],
        },
        {
          me: "What happened to saying hello?",
          reply: [
            "My goodness, that mind of yours! I only meant to ask if you wanted to have some fun!",
          ],
        },
        {
          me: "Excuse me?",
          reply: [
            "Oh! Forgive my language; let me clarify myself! I meant to say, are you Down To Fall in love with me?",
          ],
        },
      ],
      [
        {
          pre: "Oh, silly me!",
          me: ["Yes! I’m up for some fun with you!"],
          reply: [
            "That’s fantastic! You chose the right person for fun! With all the guys I’ve met and all the places I’ve been, I will make sure the next time you think of fun, you think about me ☺️",
            "Get ready to have the time of your life!",
          ],
        },
        {
          me: ["Ooh, what kind of fun are we having?"],
          reply: [
            "Oh, I like this energy!!!!! I will show you all sorts of fun you can think of! Trust me, you came to the right place 😉",
            "Get ready to have the time of your life!",
          ],
        },
        {
          me: ["Umm, no, thank you. I don’t think I’m ready for this."],
          reply: [
            "Aww, that’s too bad. But that’s not my loss, dear; it’s yours. Good luck trying to find someone better than me 😉",
            "Toodle-loo 💋 ",
          ],
        },
      ],
    ],
  },
  {
    id: "pardoner",
    name: "Pardoner",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "insert",
    match: true,
    open: "",
    rounds: [
      // Round 1 (stays a normal array)
      [
        {
          me: "DTF?!",
          reply: ["DTF. Down To have some Fun!"],
        },
        {
          me: "What happened to saying hello?",
          reply: [
            "My goodness, that mind of yours! I only meant to ask if you wanted to have some fun!",
          ],
        },
        {
          me: "Excuse me?",
          reply: [
            "Oh! Forgive my language; let me clarify myself! I meant to say, are you Down To Fall in love with me?",
          ],
        },
      ],
      // Round 2 (wrapped in { pre, options } so "Oh, silly me!" sends first)
      {
        pre: "Oh, silly me!",
        options: [
          {
            me: ["Yes! I’m up for some fun with you!"],
            reply: [
              "That’s fantastic! You chose the right person for fun! With all the guys I’ve met and all the places I’ve been, I will make sure the next time you think of fun, you think about me ☺️",
              "Get ready to have the time of your life!",
            ],
          },
          {
            me: ["Ooh, what kind of fun are we having?"],
            reply: [
              "Oh, I like this energy!!!!! I will show you all sorts of fun you can think of! Trust me, you came to the right place 😉",
              "Get ready to have the time of your life!",
            ],
          },
          {
            me: ["Umm, no, thank you. I don’t think I’m ready for this."],
            reply: [
              "Aww, that’s too bad. But that’s not my loss, dear; it’s yours. Good luck trying to find someone better than me 😉",
              "Toodle-loo 💋 ",
            ],
          },
        ],
      },
    ],
    close: "",
  },
  {
    id: "fiveworkers",
    name: "Five Craft Workers",
    color: "var(--color-3)",
    location: "2 km away",
    bio: "insert",
    match: false,
  },

  {
    id: "reeve",
    name: "Reeve",
    color: "var(--color-3)",
    location: "2 km away",
    bio: "insert.",
    match: false,
  },
  {
    id: "clerk",
    name: "The Clerk",
    age: "27",
    color: "var(--color-7)",
    location: "Loyola Heights, QC",
    bio: "Perpetual philosophy student. I own twenty books of Aristotle, bound in black and red, and very little else: no fiddle, no fine robes, and a horse as thin as I am. Whatever coin my friends send goes to books and schooling, and I pray for their souls in return. I speak little, but when I do, I try to make it worth the wait. Gladly would I learn, and gladly would I teach. ",
    lf: "Someone patient, loyal, and fond of a long story. Ask me about Griselda.",
    match: true,
    open: "Good day. I confess I am out of practice at this. Your message arrived in the middle of a very persuasive argument on logic, and I find I have lost my place. Hey there!",
    rounds: [
      [
        {
          me: "What are you reading right now?",
          reply: [
            "Aristotle, as ever. It is the one luxury I permit myself. I have no wish for a fiddle or a fine robe when I have the Philosopher for company.",
            "Tell me, what do you value most in a person: wit, wealth, or constancy?",
          ],
        },
        {
          me: "You don't say much, do you?",
          reply: [
            "I speak when there is something worth saying, and then I try to say it plainly. It is a poor habit for a dating app, I am told, but it saves time.",
            "Tell me, what do you value most in a person: wit, wealth, or constancy?",
          ],
        },
        {
          me: "Your horse looks pretty skinny in your photo.",
          reply: [
            "He is, and he is my best friend. We are both underfed and rich in thoughts. He teaches me patience. I teach him nothing, as he cannot read.",
            "Tell me, what do you value most in a person: wit, wealth, or constancy?",
          ],
        },
      ],
      [
        {
          me: "Constancy, definitely.",
          reply: [
            "A wise answer. I know a story of a woman named Griselda, who bore every trial her husband set before her without complaint. Some find it too much. I say it shows how far faithfulness may go, though I would never test anyone so.",
          ],
        },
        {
          me: "Wit. I love a good conversation.",
          reply: [
            "Then we shall get on well. I love to learn and to teach in turn, and I offer syllogisms at no extra charge.",
          ],
        },
        {
          me: "Wealth, honestly.",
          reply: [
            "Ah. Then I fear my offer is a poor one: twenty books, a thin horse, and a prayer for you whenever I can spare one. But I promise it is sincere.",
          ],
        },
      ],
    ],
    close:
      "I own little and say less, but what I know I will gladly share, and what I promise I will keep.",
  },
  {
    id: "manoflaw",
    name: "The Man of Law",
    age: "52",
    color: "var(--color-7)",
    location: "Rockwell, Makati",
    bio: "Careful, well-spoken, and in great demand. I know every case and statute back to Ferdinand Marcos' (not the junior’s) day, and I can draft a contract so airtight that no one can find fault with it. My property portfolio is impressive, and everything I buy is held outright, naturally. I look busier than I am, but I am very busy. Simple coat, striped belt.",
    lf: "Someone who reads the fine print and appreciates a well-structured argument. Please note that I will read your terms and conditions.",
    match: true,
    open: "Good evening. Before we proceed, I should note that by matching, we have formed an informal understanding. I shall endeavor to make it a pleasant one.",
    rounds: [
      [
        {
          me: "Haha, are you always this formal?",
          reply: [
            "Always, though I'm told the effect is charming. I have drafted so many documents that I've forgotten how to speak without a clause. I'll try 'hello' and see how it goes. Hello.",
            "May I ask what you are seeking? I find it saves a great deal of trouble to establish terms at the outset",
          ],
        },
        {
          me: "What do you do for fun?",
          reply: [
            "I buy land. It is an excellent hobby, and I do it so quietly that nobody realizes how much I have bought.",
            "May I ask what you are seeking? I find it saves a great deal of trouble to establish terms at the outset",
          ],
        },
        {
          me: "Do I need to sign something?",
          reply: [
            "Not yet, though I could draw up a mutual agreement within the hour. No one has ever found a flaw in my work, and I intend to keep it that way.",
            "May I ask what you are seeking? I find it saves a great deal of trouble to establish terms at the outset",
          ],
        },
      ],
      [
        {
          me: "Just someone to talk to.",
          reply: [
            "A reasonable and clearly stated aim. I know many stories. Shall I tell you of Constance, a woman of great virtue, tested by storms, sea voyages, and some truly wicked mothers-in-law?",
          ],
        },
        {
          me: "A long-term relationship.",
          reply: [
            "Excellent, I shall note it for the record. Long-term commitments are my specialty, though I suggest a probationary period of three dates before anything is put in writing.",
          ],
        },
        {
          me: "I'm not really sure yet.",
          reply: [
            "Perfectly acceptable. Ambiguity is the enemy of a contract, but a friend to romance, I'm told. We shall leave the matter open and revisit it when we both have more information.",
          ],
        },
      ],
    ],
    close:
      "Others may call me cautious, but I have never once regretted reading the fine print, and I suspect you are worth reading in full.",
  },
  {
    id: "merchant",
    name: "The Merchant",
    age: "42",
    color: "var(--color-7)",
    location: "Taft, Manila",
    bio: "Forked beard, Flemish beaver hat, and boots clasped just so. I speak solemnly about my profits, which are considerable, thank you for asking. Currency exchange is my game, and nobody could tell I'm anything but flush. If you’re looking for a Splenda daddy, swipe right! Status: It’s complicated.",
    lf: "Someone who appreciates a good deal and doesn't ask too many questions about my accounts.",
    match: true,
    open: "Ah, a match! A fine investment on both sides, I should say. Merchant, import and export, currency exchange, and general gentleman of means. Lovely hat, wouldn't you say?",
    rounds: [
      [
        {
          me: "Nice hat! Is that real vintage?",
          reply: [
            "Vintage! naturally. I wouldn't wear anything less. Appearance is half of business, and business is three-quarters of everything else.",
            "Now tell me, are you the careful sort, or do you like to take a risk?",
          ],
        },
        {
          me: "So what do you trade?",
          reply: [
            "A bit of everything: cloth, wool, and, my specialty, currency exchange. I could sell you shields at a very fair rate. I always speak of my gains, never my losses, for the sake of brevity.",
            "Now tell me, are you the careful sort, or do you like to take a risk?",
          ],
        },
        {
          me: "Your profile says 'it's complicated'...",
          reply: [
            "Ah. Yes. I have been married scarcely two months, and I have learned more about my wife in sixty days than in all my years of trade. Let us speak of cheerier things, like interest rates.",
            "Now tell me, are you the careful sort, or do you like to take a risk?",
          ],
        },
      ],
      [
        {
          me: "Careful. I like to save.",
          reply: [
            "Admirable! I do the same, and I speak of it constantly. Never mind that there are a few outstanding items on my ledger. A temporary matter.",
          ],
        },
        {
          me: "I like a little risk.",
          reply: [
            "A kindred spirit! The sea is full of risk, and risk is only profit that hasn't shown up yet.",
          ],
        },
        {
          me: "Depends on the person.",
          reply: [
            "Wise. I have invested in the wrong party once or twice (my marriage, for instance), but this is no time for sad stories.",
          ],
        },
      ],
    ],
    close:
      "Nobody knows I'm in debt, since the hat does most of the work, but you make me think I'd rather be honest than impressive, which for me is a very risky investment.",
  },
  {
    id: "physician",
    name: "Physician",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "insert",
    match: true,
    open: "",
    rounds: [
      [
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
      ],
      [
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
      ],
    ],
    close: "",
  },
  {
    id: "canon",
    name: "Canon",
    color: "var(--color-4)",
    location: "4 km away",
    bio: "insert",
    match: false,
  },
  {
    id: "franklin",
    name: "Franklin",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "insert",
    match: true,
    open: "",
    rounds: [
      [
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
      ],
      [
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
      ],
    ],
    close: "",
  },
  {
    id: "unsure",
    name: "Unsure",
    color: "var(--color-7)",
    location: "1 km away",
    bio: "insert",
    match: true,
    open: "",
    rounds: [
      [
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
        {
          me: "",
          reply: ["", ""],
        },
      ],
      [
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
        {
          me: "",
          reply: [""],
        },
      ],
    ],
    close: "",
  },
];

// lookup
export const byId = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));
CANDIDATES.forEach((c) => {
  c.image = photos[`./assets/set1/${c.id}.jpg`];
});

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
    id: "wifeofbath",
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
      {
        pre: "Oh, silly me!",
        options: [
          {
            me: "Yes! I’m up for some fun with you!",
            reply: [
              "That’s fantastic! You chose the right person for fun! With all the guys I’ve met and all the places I’ve been, I will make sure the next time you think of fun, you think about me ☺️",
            ],
            close: "Get ready to have the time of your life!",
          },
          {
            me: "Ooh, what kind of fun are we having?",
            reply: [
              "Oh, I like this energy!!!!! I will show you all sorts of fun you can think of! Trust me, you came to the right place 😉",
            ],
            close: "Get ready to have the time of your life!",
          },
          {
            me: "Umm, no, thank you. I don’t think I’m ready for this.",
            reply: [
              "Aww, that’s too bad. But that’s not my loss, dear; it’s yours. Good luck trying to find someone better than me 😉",
            ],
            close: "Toodle-loo 💋",
          },
        ],
      },
    ],
  },
  {
    id: "dyer",
    name: "The Dyer",
    age: "55",
    color: "var(--color-8)",
    location: "Marikina City",
    bio: "I love a bold color and an even bolder seat at the high table.",
    lf: "Friends, networks, and connections.",
    match: false,
  },

  {
    id: "pardoner",
    name: "The Pardoner",
    age: "30",
    color: "var(--color-5)",
    location: "Quiapo, Manila",
    bio: "I'm quite good with words, if I do say so myself. Need some advice, a little assurance, or someone to convince you that everything will be alright? I'm your man then! I travel around telling stories, giving sermons, and meeting all sorts of people. I also happen to have a few special relics that might interest you. Don't worry, I know what I'm doing. (*winks*)",
    lf: "Someone generous, easy to convince, and who knows how to appreciate a good story.",
    match: true,
    open: [
      "Ah, a fortunate match! I must say, you look like someone with a good heart. And good hearts, my dear, deserve good company.",
      "How lovely to meet you!",
    ],
    rounds: [
      [
        {
          me: "You're quite the charmer, aren't you?",
          reply: [
            "Why, thank you! A pleasant voice and a convincing smile can open many doors. Though I must say, yours is quite the sight as well.",
            "Now, let me ask you something. What do you consider the greatest human weakness?",
          ],
        },
        {
          me: "What exactly do you do for a living?",
          reply: [
            "I am a pardoner! I travel and preach about the dangers of sin, especially greed. I also offer indulgences and display holy relics to encourage the faithful. A noble profession, wouldn't you agree?",
            "Now, let me ask you something. What do you consider the greatest human weakness?",
          ],
        },
        {
          me: "Are those religious relics in your pictures!?",
          reply: [
            "Indeed! Very special pieces, each with a remarkable story. A relic can inspire great devotion, especially when presented by someone who knows how to tell its tale.",
            "Now, let me ask you something. What do you consider the greatest human weakness?",
          ],
        },
      ],
      [
        {
          me: "Greed. It brings out the worst in people.",
          reply: [
            "Ah! An excellent answer! In fact, I have a sermon prepared on precisely that subject: Radix malorum est Cupiditas. The root of all evil is greed. I could tell you all about it, though I do accept donations.",
          ],
        },
        {
          me: "Pride. People think too highly of themselves.",
          reply: [
            "A thoughtful answer. Pride can certainly lead people astray. Though I must admit, a little confidence never hurt anyone. Especially someone with my talents.",
          ],
        },
        {
          me: "Dishonesty. I can't stand a liar.",
          reply: [
            "Dishonesty? A serious accusation! I do hope you aren't suggesting that I have anything to hide. I am a man of the Church, after all!",
          ],
        },
      ],
    ],
    close: [
      "I could preach to you about all sorts of things, but I think I'll save my best words for when we meet.",
      "Though, I won't say no to a little offering. Your number, perhaps?",
    ],
  },
  {
    id: "haberdasher",
    name: "The Haberdasher",
    age: "52",
    color: "var(--color-2)",
    location: "Lipa, Batangas",
    bio: "I'd make a fine nobleman someday, and my wife agrees (don’t tell my wife I’m here).",
    lf: "A noblewoman.",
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
    id: "carpenter",
    name: "The Carpenter",
    age: "58",
    color: "var(--color-1)",
    location: "San Mateo, Rizal",
    bio: "Build! Build! Build!",
    lf: "Someone who won’t measure twice 😉.",
    match: false,
  },
  {
    id: "physician",
    name: "The Physician",
    age: "45",
    color: "var(--color-4)",
    location: "St. Luke's BGC, Taguig",
    bio: "A hardworking family medicine doctor who can cure any illness you bring to me. I am the best at what I do, and I especially love going to the gym every day before or after work. I may seem like I'm busy, but I will make time for you, anytime, anywhere, any day. I firmly believe that the best thing about my job is the salary (because who doesn't love money?)",
    lf: "Someone to care for, cherish, and cure- I mean, love. I specifically want someone who will pick me, choose me, love me.",
    match: true,
    open: [
      "It's a beautiful day to save lives.",
      "But it's more beautiful now that you're in my life.",
    ],
    rounds: [
      [
        {
          me: "Hello to you too! How are you?",
          reply: [
            "They say an apple a day keeps the doctor away, but if you're the best at what you do, no apple can ever compete with you.",
            "So, what brings you here? I can't say I'm surprised to see you swipe on me. I'm a catch, after all.",
            "What was it that caught your eye? My profession, my physique, my money?",
          ],
        },
        {
          me: "Weird way to say hi #sendhelp",
          reply: [
            "Help? Do you need help? I'm help. I can give you help!",
            "So, what brings you here? I can't say I'm surprised to see you swipe on me. I'm a catch, after all.",
            "What was it that caught your eye? My profession, my physique, my money?",
          ],
        },
        {
          me: "Wow, really?",
          reply: [
            "Not a fan of pickup lines, huh? That's alright. I'll pick you up on a date instead.",
            "So, what brings you here? I can't say I'm surprised to see you swipe on me. I'm a catch, after all.",
            "What was it that caught your eye? My profession, my physique, my money?",
          ],
        },
      ],
      [
        {
          me: "I saw that you liked going to the gym. What else do you like to do outside of work?",
          reply: [],
        },
        {
          me: "I like that you're a doctor. So, what exactly do you do?",
          reply: [],
        },
        {
          me: "I think you're handsome and funny. Can you tell me more?",
          reply: [],
        },
      ],
    ],
    close: [
      {
        from: "me",
        text: "Hello? Are you still here? I've been waiting for a few minutes...",
      },
      { from: "system", text: "Your match has been logged out." },
      { from: "me", text: "Ay nakatulog" },
    ],
  },

  {
    id: "franklin",
    name: "The Franklin",
    age: "60",
    color: "var(--color-7)",
    location: "Boracay Island, Aklan",
    bio: "I love throwing parties and hosting dinners. I love food. I love wine. My favorite is Cabernet Sauvignon because it is exquisite. I am looking for love and hopefully a wife, too. I can make you happy because I will give you everything you want and need.",
    lf: "Someone who likes to party, eat, drink, and celebrate life #YouOnlyDieOnce",
    match: true,
    open: [
      "Hello sweetheart!",
      "Do you like the view? You do?",
      "You're my best view.",
    ],
    rounds: [
      [
        {
          me: "Is this how you say hello?",
          reply: [
            "Oh, my love, forgive my frankness. I am new to this dating thing. My son told me it would be good to meet new people.",
            "My parties are starting to feel lonely. Is that why you are here?",
          ],
        },
        {
          me: "Excuse me, what?",
          reply: [
            "Oh, my love, forgive my frankness. I am new to this dating thing. My son told me it would be good to meet new people.",
            "My parties are starting to feel lonely. Is that why you are here?",
          ],
        },
        {
          me: "Hi?",
          reply: [
            "Oh, my love, forgive my frankness. I am new to this dating thing. My son told me it would be good to meet new people.",
            "My parties are starting to feel lonely. Is that why you are here?",
          ],
        },
      ],

      [
        {
          me: "Yes, I am interested in getting to know you more!",
          reply: [
            "That's great to know! It rarely happens that people I meet want to know more about me aside from what they see on the outside. I think you're different. You've captivated me.",
            "It seems that we are hitting it off real good. I think I am getting the hang of this dating thing! What else do you want to know, dearest?",
          ],
        },
        {
          me: "I saw food, drinks, and parties, and I did not see any other option but to swipe!",
          reply: [
            "Fantastic! I think we will bond a lot over these things. With me, you never have to worry about not being able to have these things again.",
            "It seems that we are hitting it off real good. I think I am getting the hang of this dating thing! What else do you want to know, dearest?",
          ],
        },
        {
          me: "I thought it would be interesting to have a sugar daddy",
          reply: [
            "Oh, that's unexpected. I've never been a sugar daddy before, but I can learn how to be a good one for you, sweetheart.",
            "It seems that we are hitting it off real good. I think I am getting the hang of this dating thing! What else do you want to know, dearest?",
          ],
        },
      ],
      [
        {
          me: "What kind of person are you, besides the partying?",
          reply: ["Anything and anyone you can imagine!"],
        },
        {
          me: "How often do you party? And which places?",
          reply: [
            "Oh, get comfortable because I am about to tell you EVERYTHING!",
          ],
        },
        {
          me: "What's your bank account number? How many cards do you own?",
          reply: ["Do you really need to know that, sweetie?"],
        },
      ],
    ],
    close: [
      "I am more than excited to tell you more, but I do hope you stay beyond whatever you already know now.",
      "I promise that I am worth your every while.",
    ],
  },
  {
    id: "tapicer",
    name: "The Tapicer",
    age: "45",
    color: "var(--color-3)",
    location: "Los Baños, Laguna",
    bio: "I believe that art is best appreciated by looking at the intricate details.",
    lf: "Someone who likes tapestries and is willing to listen to me yap about them.",
    match: false,
  },

  {
    id: "shipman",
    name: "The Shipman",
    age: "38",
    color: "var(--color-8)",
    location: "Ermita, Manila",
    bio: "A seaman by trade, I've spent most of my life aboard ships, sailing through distant ports. I've dealt with rough waters, long voyages, and all sorts of people—what more could you ask for? I'm not one for fancy talk, but I know my way around you. Just don't expect me to stay on land for too long.",
    lf: "A baby girl who doesn't mind a little adventure and can put up with me being away at sea now and then.",
    match: true,
    open: [
      "Ahoy! Don't think I've seen aboard before. I'm a seaman, been sailing for years now.",
      "Tell me, have you ever been out at sea?",
    ],
    rounds: [
      [
        {
          me: "Never! What's it like?",
          reply: [
            "It's a different world out there. The sea can be calm one day and unforgiving the next. You learn to respect it, that's for sure.",
            "Now, if you were aboard my ship, what would you do during a long voyage?",
          ],
        },
        {
          me: "Must be nice traveling all over the world.",
          reply: [
            "Aye, I've seen plenty of ports and distant shores. Though traveling for work isn't quite the same as going on holiday. There's always a vessel to look after.",
            "Now, if you were aboard my ship, what would you do during a long voyage?",
          ],
        },
        {
          me: "Isn't being a seaman dangerous?",
          reply: [
            "It can be. Rough waters, unpredictable weather, and long journeys come with the trade. But a good seaman knows how to handle himself!",
            "Now, if you were aboard my ship, what would you do during a long voyage?",
          ],
        },
      ],
      [
        {
          me: "Help the crew with their work.",
          reply: [
            "That's the spirit! A ship runs best when everyone does their part. I could use another pair of hands.",
          ],
        },
        {
          me: "Stay on deck and enjoy the view.",
          reply: [
            "Can't blame you. There's nothing quite like the open sea, especially when the weather's fair. Just don't get in the crew's way.",
          ],
        },
        {
          me: "Find somewhere comfortable to sleep.",
          reply: [
            "Ha! You'll have to earn your rest aboard my vessel. There's always something that needs doing, even on the quietest days.",
          ],
        },
      ],
    ],
    close: [
      "You get used to the sea after a while. Though, I'll admit, it never gets boring. There's always something waiting to go wrong!",
      "Well, I've got another voyage coming up soon. But if there's one thing that could make me stay on shore a little longer, it might just be you. So, when are we setting sail?",
    ],
  },

  {
    id: "weaver",
    name: "The Weaver",
    age: "31",
    color: "var(--color-6)",
    location: "Marikina City",
    bio: "Weaves for a living.",
    lf: "A gal with a good weave 👩‍🦱.",
    match: false,
  },

  {
    id: "knight",
    name: "The Knight",
    age: "47",
    color: "var(--color-3)",
    location: "Intramuros, Manila",
    bio: "I've spent much of my life traveling and serving in battles, so I've had my fair share of adventures. I value honesty, respect, and keeping my word. I'm not really one for showing off. I'd rather let my actions speak for themselves.",
    lf: "Someone kind, genuine, and who values loyalty as much as I do.",
    match: true,
    open: [
      "Good day. It is a pleasure to make your acquaintance. I hope your travels have been kind to you.",
      "Mine have been rather long, but I suppose every journey has its purpose, for it led me to you.",
    ],
    rounds: [
      [
        {
          me: "You sound like you've been through a lot.",
          reply: [
            "Battles and distant lands have tested me. Each experience has taught me something, though I believe there is always more to learn.",
            "May I ask what you value most in another person?",
          ],
        },
        {
          me: "Are you always this formal?",
          reply: [
            "I try to show others the courtesy they deserve. Though I suppose I can loosen up a little. Not every conversation needs to sound like a royal audience.",
            "May I ask what you value most in another person?",
          ],
        },
        {
          me: "What is the greatest battle you've fought?",
          reply: [
            "There have been many, but I would rather not measure a life by the number of battles won. What matters most is why one chooses to fight, and whom one protects.",
            "May I ask what you value most in another person?",
          ],
        },
      ],
      [
        {
          me: "Courage and strength.",
          reply: [
            "Admirable qualities, indeed! Courage is not the absence of fear, but the willingness to act despite it. Strength, however, should never be used to oppress another.",
          ],
        },
        {
          me: "Honesty and loyalty.",
          reply: [
            "Then we share the same principles! A person's word should mean something. Without trust, even the strongest alliance will eventually fall.",
          ],
        },
        {
          me: "Kindness and humility.",
          reply: [
            "A wise choice! A person may win countless battles and earn great honors, but none of these matter if they have forgotten how to treat others with kindness.",
          ],
        },
      ],
    ],
    close: [
      "I've fought in many battles, but I must say, meeting you might be the finest thing that's happened to me.",
      "Would you allow me the honor of seeing you again?",
    ],
  },
];

// lookup
export const byId = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));
CANDIDATES.forEach((c) => {
  c.image =
    photos[`./assets/set1/${c.id}.jpg`] ?? photos[`./assets/set1/${c.id}.JPG`];
});

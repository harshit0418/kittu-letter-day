// Change the nickname once. The headings, envelope and salutation all follow it.
export const nickname = "Kittu";
export const music = {
  path: "assets/music/little-waltz.mp3",
  title: "Little Waltz",
};
export const story = {
  welcome: {
    intro:
      "I wanted to put this in your hands today. Since I can’t quite reach from here, I made you a little envelope that could.",
    aside: "P.S. Open it slowly, okay?",
    button: "Open my letter",
  },
  letter: {
    greeting: `Dear ${nickname},`,
    paragraphs: [
      "Happy Letter Writing Day, meri jaan. I kept getting stuck on the first line. If you were here, I’d have handed you the page by now and said, “Pehle padh toh lo.”",
      "I’m sorry I can’t give this to you in person today. I wanted the whole awkward bit too. Me pretending to look somewhere else while you read. You looking up halfway through. I’d take that over a perfect opening line any day.",
      `Do you know how often something small happens and my first thought is, “${nickname} ko batana hai”? I love that you’re the person my day finds its way to, even from here.`,
      "Jab milenge, I owe you the paper version. You can read it with my hand in yours. Till then, keep this one somewhere you can find it on an ordinary Tuesday.",
    ],
    signature: "Tumhara, hamesha.",
  },
  distance: {
    title: "I wish distance had an undo button.",
    paragraphs: [
      "Aaj tumhara haath pakad ke yeh chitthi deni thi. I’m sorry the seat beside you has to stay empty today.",
      "If you miss me while you read this, call me. Read me your favourite line, or just keep me on the phone while you make chai. I’d love either one. I’m here, and I love you.",
    ],
  },
  poem: {
    title: `Thodi si shayari, for ${nickname}.`,
    lines: [
      "तेरे नाम की चिट्ठी तह करते हुए,",
      "एक कोना ज़रा खाली छोड़ दिया।",
      "जब मिलेंगे, वहीं तारीख़ लिखेंगे,",
      "आज के लिए एक दिल बना दिया।",
    ],
  },
  final: {
    title: `Wait ${nickname}… one last thing.`,
    button: "Open your final surprise",
    greeting: "Come here, you.",
    paragraphs: [
      "If I had one wish today, I’d ask for the few minutes it takes you to read a letter. I’d spend every one of them sitting next to you.",
      "Until I can give you a real letter and a real hug, here’s a little piece of my heart.",
    ],
    signature: "Forever yours. ❤️",
  },
};

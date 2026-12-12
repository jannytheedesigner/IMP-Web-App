export interface CultureSection {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  blocks: { title: string; body: string }[];
  highlights: string[];
  sourceNote?: string;
  regions?: { id: string; name: string; description: string }[];
}

export const cultureSections: CultureSection[] = [
  {
    id: "gule-wamkulu",
    title: "Gule Wamkulu",
    category: "Dance & living heritage",
    summary:
      "A living masked dance tradition practised by Chewa communities in Malawi and across neighbouring countries.",
    image: "/app-illustrations/CultureCornerScreen/GuleWamkuluBg.jpg",
    imageAlt: "Artwork used for the Gule Wamkulu culture feature",
    blocks: [
      {
        title: "A tradition carried by communities",
        body: "Gule Wamkulu brings together dance, music, costume and community knowledge. UNESCO records its role in important community occasions and in passing social values between generations.",
      },
      {
        title: "Listen with respect",
        body: "UNESCO inscribed Gule Wamkulu on the Representative List of the Intangible Cultural Heritage of Humanity in 2008. It remains living heritage, not simply a stage show; some knowledge and responsibilities belong to practitioners and communities.",
      },
    ],
    highlights: ["Chewa heritage", "Recognised by UNESCO in 2008", "Dance, music and community"],
    sourceNote: "Source: UNESCO, Gule Wamkulu (Representative List, 2008).",
  },
  {
    id: "music-map",
    title: "Music across Malawi",
    category: "Regional music map",
    summary:
      "Explore a few publicly documented connections between place, language, dance and music. Regional labels are a starting point, not cultural boundaries.",
    image: "/app-illustrations/CultureCornerScreen/TapARegion.png",
    imageAlt: "Illustration inviting visitors to explore regions of Malawi",
    blocks: [
      {
        title: "A guide, not a boundary",
        body: "These selectors offer a small entry point. Communities and traditions overlap across regional lines; use them to explore, not to label or define a whole area.",
      },
    ],
    highlights: ["Northern Region", "Central Region", "Southern Region"],
    regions: [
      {
        id: "north",
        name: "Northern Region",
        description:
          "The north is home to Tumbuka communities. UNESCO documents Vimbuza as a Tumbuka healing dance, while Malipenga is also associated with northern Malawi. Each has its own context and should not be treated as interchangeable.",
      },
      {
        id: "central",
        name: "Central Region",
        description:
          "Chewa communities are strongly represented in central Malawi. Gule Wamkulu is a Chewa tradition practised across national and regional borders, so it is not limited to one part of Malawi.",
      },
      {
        id: "south",
        name: "Southern Region",
        description:
          "The south is culturally diverse, with communities including Yao, Lomwe and Sena among others. Local music and dance vary from place to place; no single style represents the whole region.",
      },
    ],
    sourceNote: "Sources: UNESCO entries for Vimbuza and Gule Wamkulu; Visit Malawi, About Malawi.",
  },
  {
    id: "languages",
    title: "Languages & greetings",
    category: "Words & welcome",
    summary:
      "Malawi is multilingual. Chichewa, Chitumbuka, Chiyao, Chitonga, Chilomwe, Chisena and other languages are part of everyday life.",
    image: "/app-illustrations/CultureCornerScreen/Words&HistoryPatterns.svg",
    imageAlt: "Local pattern artwork for the language and greetings feature",
    blocks: [
      {
        title: "A few Chichewa greetings",
        body: "Moni means hello. Muli bwanji? is a polite way to ask how someone is. Ndili bwino, zikomo means I am fine, thank you.",
      },
      {
        title: "Language carries music",
        body: "The language of a song shapes its rhythm, rhyme and meaning. Greetings and expressions can vary with language, place and relationship, so learning from fluent speakers is always welcome.",
      },
    ],
    highlights: [
      "Moni - Hello",
      "Muli bwanji? - How are you?",
      "Ndili bwino, zikomo - I am fine, thank you",
    ],
    sourceNote:
      "Language overview: Visit Malawi, About Malawi. Greetings are introductory examples; usage varies by context.",
  },
  {
    id: "music-history",
    title: "A century in sound",
    category: "Music & memory",
    summary:
      "Malawian music continues to grow through community performance, faith, broadcast, recording and new creative tools.",
    image: "/app-illustrations/CultureCornerScreen/Words&HistoryPatterns.svg",
    imageAlt: "Local pattern artwork for the music history feature",
    blocks: [
      {
        title: "Music in community",
        body: "Songs and instruments accompany dance, celebration, worship, storytelling and everyday life. Their meaning is connected to the people and occasions that carry them.",
      },
      {
        title: "New ways to share",
        body: "Radio, recordings and later digital tools have created more ways for musicians and listeners to share music. Gospel, reggae, hip-hop and other styles sit alongside older and local traditions.",
      },
      {
        title: "A living history",
        body: "There is no single timeline for Malawi's music. Artists, families and communities preserve different histories, and today's music keeps adding new chapters.",
      },
    ],
    highlights: ["Community traditions", "Broadcast & recordings", "New generations of music"],
  },
  {
    id: "kalimba",
    title: "Kalimba",
    category: "Instrument",
    summary:
      "A thumb piano whose plucked metal tines create clear, bell-like notes and repeating melodic patterns.",
    image: "/app-illustrations/CultureCornerScreen/Words&HistoryPatterns.svg",
    imageAlt: "Local pattern artwork for the kalimba feature",
    blocks: [
      {
        title: "How it makes sound",
        body: "The player plucks flexible metal keys with the thumbs. Tines of different lengths produce different pitches; a resonating body can add warmth to the sound.",
      },
      {
        title: "Hear the pattern",
        body: "Short phrases can repeat, vary and interlock. Listen for how a small melodic idea changes as the player adds notes or leaves space.",
      },
    ],
    highlights: ["Plucked with the thumbs", "Metal tines", "Melody through repeating patterns"],
  },
  {
    id: "ngoma",
    title: "Ngoma drums",
    category: "Instrument & rhythm",
    summary:
      "Drumming gives music its pulse and can create an active conversation between performers and dancers.",
    image: "/app-illustrations/CultureCornerScreen/Words&HistoryPatterns.svg",
    imageAlt: "Local pattern artwork for the ngoma drums feature",
    blocks: [
      {
        title: "Listen for the conversation",
        body: "A drum pattern can hold a steady pulse while another part answers, marks a change or encourages movement. The result depends on the ensemble and the occasion.",
      },
      {
        title: "A word with many uses",
        body: "Ngoma is used in different African languages and cultural settings, and its meaning changes with context. This page focuses on drums as part of music, without suggesting every community uses the word in the same way.",
      },
    ],
    highlights: ["Pulse", "Call and response", "Rhythm shared with dancers"],
  },
  {
    id: "malipenga",
    title: "Malipenga",
    category: "Dance & music",
    summary:
      "A dance tradition associated with northern Malawi, known in public descriptions for coordinated formations, song and drum rhythms.",
    image: "/app-illustrations/CultureCornerScreen/Words&HistoryPatterns.svg",
    imageAlt: "Local pattern artwork for the Malipenga feature",
    blocks: [
      {
        title: "Movement in formation",
        body: "Malipenga performances bring group movement together with song and a strong rhythmic pulse. The formations make the dancers' timing and coordination part of the spectacle.",
      },
      {
        title: "Local styles matter",
        body: "Malipenga is associated with northern Malawi, but performance details can differ between groups and occasions. This introduction stays with public descriptions rather than presenting one version as definitive.",
      },
    ],
    highlights: ["Northern Malawi", "Group formations", "Song and drum rhythms"],
  },
];

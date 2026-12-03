// Public sources and verification limits: docs/podcast-design-brief.md.
export const ORIGIN = "https://vanopodcast.com";
export const SHOW = {
  name: "VANO Podcast",
  hosts: "Ayush Puri & Michael Okocha",
  city: "Galway, Ireland",
  tagline:
    "Conversations with founders building from Ireland. The early decisions, the wrong turns, and what they’d do differently.",
  spotify: "https://open.spotify.com/show/033DSDTDi7S8VOd5mSBl0W",
  youtube: "https://www.youtube.com/@VANO.shortz",
  instagram: "https://www.instagram.com/vano_podcast/",
  apple: "https://podcasts.apple.com/ie/podcast/vano-podcast/id6804809081",
  amazon:
    "https://music.amazon.com/podcasts/f35fd03a-4570-4d5b-b708-32d37c1cd6c1/vano-podcast",
  feed: "https://anchor.fm/s/11429ec5c/podcast/rss",
  genres: ["Business", "Entrepreneurship"],
  shareImage: "/podcast/og-podcast-v2.png",
};
export const SHOW_KEYWORDS = [
  "VANO Podcast",
  "Irish founder podcast",
  "Irish startup podcast",
  "Irish business podcast",
  "podcasts in Ireland",
  "Galway podcast",
  "founder interviews",
  "startup stories Ireland",
  "entrepreneurship podcast",
  "young founders Ireland",
  "be a podcast guest Ireland",
  "Ayush Puri",
  "Michael Okocha",
];
export const BOOKING = { whatsapp: "353899817111" };
export const CONTACT = {
  linkedin: "https://www.linkedin.com/in/ayush-puri-4b88b8357/",
};
export const HOSTS = [
  {
    id: `${ORIGIN}/about#ayush-puri`,
    name: "Ayush Puri",
    sameAs: [CONTACT.linkedin],
  },
  { id: `${ORIGIN}/about#michael-okocha`, name: "Michael Okocha", sameAs: [] },
];
export const PLATFORMS = [
  {
    name: "Spotify",
    url: SHOW.spotify,
    handle: "VANO Podcast",
    note: "Watch & listen",
    icon: "spotify",
  },
  {
    name: "Apple Podcasts",
    url: SHOW.apple,
    handle: "VANO Podcast",
    note: "Listen to the show",
    icon: "applepodcasts",
  },
  {
    name: "YouTube",
    url: SHOW.youtube,
    handle: "@VANO.shortz",
    note: "Episodes & clips",
    icon: "youtube",
  },
  {
    name: "Amazon Music",
    url: SHOW.amazon,
    handle: "VANO Podcast",
    note: "Listen to the show",
    icon: "amazonmusic",
  },
  {
    name: "Instagram",
    url: SHOW.instagram,
    handle: "@vano_podcast",
    note: "Clips & updates",
    icon: "instagram",
  },
];
export type GuestLink = { label: string; url: string };
export type Episode = {
  number: number;
  slug: string;
  title: string;
  guest: string;
  company?: string;
  date: string;
  length: string;
  duration: string;
  spotifyId: string;
  youtubeId?: string;
  youtubeUploaded?: string;
  youtubeAgeRestricted?: boolean;
  imageSize?: [number, number];
  companyUrl?: string;
  image: string;
  description: string;
  topics: string[];
  companyDescription?: string;
  links: GuestLink[];
  sources: GuestLink[];
};
export const EPISODES: Episode[] = [
  {
    number: 6,
    slug: "jonathan-lane-building-for-a-greater-purpose",
    title: "Building for a Greater Purpose",
    guest: "Jonathan Lane",
    company: "BranchAI",
    date: "2026-11-18",
    length: "1 hr 8 min",
    duration: "PT1H7M51S",
    spotifyId: "7cIHtNpJ5ha3JSI0hBPA5m",
    youtubeId: "k9NCtbFwnNM",
    youtubeUploaded: "2026-11-18T16:13:02-08:00",
    image: "/podcast/ep06.jpg",
    description:
      "Jonathan Lane, CEO of BranchAI, joins Ayush and Michael to talk about building a study companion for secondary school students with dyslexia, caring about the problem you solve, and finding a purpose beyond profit.",
    topics: [
      "Accessible learning",
      "Building with AI",
      "Purpose beyond profit",
      "Finding a problem worth solving",
    ],
    companyDescription:
      "In this conversation, Jonathan describes BranchAI as a study companion for secondary school students with dyslexia. The episode explores why he is building it and the impact he wants the work to have.",
    links: [],
    sources: [
      { label: "Original episode on Spotify", url: "https://open.spotify.com/episode/7cIHtNpJ5ha3JSI0hBPA5m" },
      { label: "Full episode on YouTube", url: "https://www.youtube.com/watch?v=k9NCtbFwnNM" },
      { label: "Original podcast RSS", url: SHOW.feed },
    ],
  },
  {
    number: 5,
    slug: "frank-forde-whiskey-born-from-love",
    title: "A Whiskey Born From Love",
    guest: "Frank Forde",
    company: "Saudade & Sláinte",
    date: "2026-11-02",
    length: "44 min",
    duration: "PT44M11S",
    spotifyId: "0j8s4tswMxcj7ser5JdGYF",
    youtubeId: "pmXtzuVYctw",
    youtubeUploaded: "2026-11-02T16:23:28-08:00",
    youtubeAgeRestricted: true,
    image: "/podcast/ep05.png",
    imageSize: [1672, 941],
    description:
      "Frank Forde joins VANO Podcast to discuss building Saudade & Sláinte Irish Whiskey: the Irish-Brazilian love story behind the brand, its target market, marketing, pricing and the challenges of starting a whiskey business.",
    topics: [
      "The story behind the brand",
      "Irish & Brazilian culture",
      "Finding a target market",
      "Marketing & pricing",
    ],
    companyDescription:
      "Saudade & Sláinte is the Irish whiskey venture founded by Dunmore native Frank Forde with Galway partners Gareth Carrick and Mark Kavanagh. The brand brings together Frank’s Irish roots and his Brazilian wife Joecy’s culture. Frank’s own profile describes his VANO conversation as a founder interview about the brand, its market and building the company.",
    links: [
      {
        label: "Frank Forde · LinkedIn",
        url: "https://ie.linkedin.com/in/frank-forde-09b759445",
      },
    ],
    sources: [
      {
        label: "Full episode on YouTube",
        url: "https://www.youtube.com/watch?v=pmXtzuVYctw",
      },
      {
        label: "Original episode on Spotify",
        url: "https://open.spotify.com/episode/0j8s4tswMxcj7ser5JdGYF",
      },
      {
        label: "Frank’s founder profile & VANO interview details",
        url: "https://ie.linkedin.com/in/frank-forde-09b759445",
      },
      {
        label: "The Tuam Herald · the story behind the brand",
        url: "https://www.tuamherald.ie/2026/10/20/unique-whiskey-blend-tells-a-dunmore-brazilian-love-story/",
      },
    ],
  },
  {
    number: 4,
    slug: "jack-garvey-ganzy",
    title: "Betting it all on USA",
    guest: "Jack Garvey",
    company: "Ganzy",
    companyUrl: "https://ganzy.ie",
    date: "2026-08-24",
    length: "58 min",
    duration: "PT58M12S",
    spotifyId: "3sJHxzaGcY8VC0ZYgvQYQ0",
    youtubeId: "VtugPHTEOXo",
    youtubeUploaded: "2026-10-22T13:01:41-07:00",
    image: "/podcast/ep04.jpg",
    description:
      "Jack Garvey joins Ayush and Michael to talk about building Ganzy, selling to Americans from Ireland, AI tools and the pull of San Francisco.",
    topics: [
      "Selling into the US",
      "AI & second brains",
      "Student life & admissions",
      "Moving to San Francisco",
    ],
    companyDescription:
      "Jack is the founder of Ganzy. In this conversation, he describes a student product spanning study, sport and college admissions. His public founder profile describes Ganzy as a platform for Leaving Cert planning, using real exam data. Explore his work and the direction behind the episode below.",
    links: [
      { label: "Ganzy · ganzy.ie", url: "https://ganzy.ie" },
      { label: "Jack Garvey · founder website", url: "https://jackgarvey.me/" },
    ],
    sources: [
      {
        label: "Original episode on Spotify",
        url: "https://open.spotify.com/episode/3sJHxzaGcY8VC0ZYgvQYQ0",
      },
      { label: "Jack’s public founder profile", url: "https://jackgarvey.me/" },
    ],
  },
  {
    number: 3,
    slug: "krios-ahroon-michael",
    title: "You need to think bigger",
    guest: "Ahroon Santhosh & Michael Sweeney Heffernan",
    company: "Kríos",
    companyUrl: "https://www.krios.ie/",
    date: "2026-07-27",
    length: "1 hr 24 min",
    duration: "PT1H24M50S",
    spotifyId: "30uFSwmdO6rmQDSgJz7fyT",
    youtubeId: "Xx-27DEZGzI",
    youtubeUploaded: "2026-10-22T05:00:32-07:00",
    image: "/podcast/ep03.jpg",
    description:
      "The CEO and CTO of Kríos join the show from Cork for a conversation about ambition, vibe coding, creativity, books and building with AI.",
    topics: [
      "AI sales training",
      "Vibe coding",
      "Mindset & ambition",
      "Books & creativity",
    ],
    companyDescription:
      "Kríos builds AI roleplay and coaching for door-to-door sales teams. Based in Cork under Heloria Labs, its team includes CEO Ahroon Santhosh, CTO Michael Sweeney Heffernan and go-to-market lead Abraham Kurian. Ahroon and Michael are the two guests in this episode.",
    links: [
      { label: "Kríos · krios.ie", url: "https://www.krios.ie/" },
      {
        label: "Ahroon Santhosh · LinkedIn",
        url: "https://www.linkedin.com/in/ahroon-santhosh/",
      },
      {
        label: "Michael Sweeney Heffernan · LinkedIn",
        url: "https://www.linkedin.com/in/michael-sweeney-heffernan-589155354",
      },
      {
        label: "Kríos · LinkedIn",
        url: "https://ie.linkedin.com/company/kr%C3%ADos",
      },
    ],
    sources: [
      {
        label: "Original episode on Spotify",
        url: "https://open.spotify.com/episode/30uFSwmdO6rmQDSgJz7fyT",
      },
      {
        label: "Kríos · official team and company details",
        url: "https://www.krios.ie/about",
      },
    ],
  },
  {
    number: 2,
    slug: "milosz-nelka-business-at-17",
    title: "Building a business at 17",
    guest: "Milosz Nelka",
    date: "2026-07-15",
    length: "1 hr 10 min",
    duration: "PT1H10M7S",
    spotifyId: "32VJeQVWnjK1sg4YT241E5",
    youtubeId: "p2t0pcmo-HA",
    youtubeUploaded: "2026-10-21T12:46:09-07:00",
    image: "/podcast/ep02.jpg",
    description:
      "A young entrepreneur from Cork on the habits and discipline behind balancing business, boxing and college while working towards bigger goals.",
    topics: [
      "Starting young",
      "Discipline & habits",
      "Boxing",
      "Business & college",
    ],
    links: [],
    sources: [
      {
        label: "Original episode on Spotify",
        url: "https://open.spotify.com/episode/32VJeQVWnjK1sg4YT241E5",
      },
    ],
  },
  {
    number: 1,
    slug: "vano-and-tech-startups",
    title: "VANO and tech startups",
    guest: "Ayush Puri",
    date: "2026-06-24",
    length: "1 hr 12 min",
    duration: "PT1H12M41S",
    spotifyId: "3nfizITYLmvT1w55LiDF7h",
    youtubeId: "_4a5ArpjuU8",
    youtubeUploaded: "2026-10-21T11:40:33-07:00",
    image: "/podcast/ep01.jpg",
    description:
      "The first conversation. Ayush introduces the original VANO venture, its early pivots and the experience of building a startup as a student in Galway.",
    topics: [
      "The original VANO story",
      "Early pivots",
      "Student founders",
      "Building from Galway",
    ],
    links: [{ label: "Ayush Puri · LinkedIn", url: CONTACT.linkedin }],
    sources: [
      {
        label: "Original episode on Spotify",
        url: "https://open.spotify.com/episode/3nfizITYLmvT1w55LiDF7h",
      },
    ],
  },
];
// Published Shorts checked against @VANO.shortz's catalogue on 2026-11-02.
// Guest/episode attribution checked against the original episode artwork.
// A varied editorial selection, not an all-time performance ranking.
export const CLIPS = [
  {
    id: "28nOfX6ZkM4",
    title: "Committing to your own path.",
    topic: "Founder mindset",
    caption: "Jack Garvey on choosing your own direction.",
    episode: 4,
    guest: "Jack Garvey · Ganzy",
  },
  {
    id: "Rp_ECuzP0ic",
    title: "How an AI agency began.",
    topic: "Building a business",
    caption: "Milosz Nelka on how his AI agency came about.",
    episode: 2,
    guest: "Milosz Nelka",
  },
  {
    id: "jl5HQ1lnyyA",
    title: "Create value first.",
    topic: "Building a business",
    caption:
      "A moment from our first conversation about creating value for people.",
    episode: 1,
    guest: "Ayush Puri · Team VANO",
  },
];
export const NOTES = [
  {
    slug: "frank-forde-irish-whiskey",
    title: "Frank Forde on building an Irish whiskey brand",
    description:
      "Meet Saudade & Sláinte founder Frank Forde on VANO Podcast, a founder podcast from Galway, Ireland. Episode five, the brand story and verified guest links.",
    introduction:
      "Looking for podcasts in Ireland about people building businesses? Episode five of VANO Podcast introduces Frank Forde and Saudade & Sláinte. Hosted from Galway by Ayush Puri and Michael Okocha, this Irish founder conversation explores the story behind a whiskey brand and the practical decisions involved in starting it.",
    episode: 5,
    published: "2026-11-03",
    modified: "2026-11-03",
  },
  {
    slug: "jack-garvey-ganzy",
    title: "Meet Jack Garvey, founder of Ganzy",
    description:
      "Irish founder Jack Garvey discusses Ganzy, selling into America and building from Ireland on VANO Podcast. Episode four notes and sourced business links.",
    introduction:
      "VANO Podcast is a founder interview podcast hosted from Galway, Ireland. In episode four, Jack Garvey talks about Ganzy, building an Irish startup and reaching customers in the United States. These notes introduce the guest, the conversation and the public links where you can explore his work.",
    episode: 4,
    published: "2026-11-02",
    modified: "2026-11-03",
  },
  {
    slug: "krios-founders",
    title: "Meet the Kríos team from Cork",
    description:
      "Meet Cork founders Ahroon Santhosh and Michael Sweeney Heffernan on VANO Podcast, an Irish business podcast. Episode three notes and Kríos company links.",
    introduction:
      "Episode three of VANO Podcast brings Cork founders Ahroon Santhosh and Michael Sweeney Heffernan into the conversation. For listeners exploring business podcasts in Ireland, it is a starting point for getting to know the team behind Kríos and their AI sales-training company.",
    episode: 3,
    published: "2026-11-02",
    modified: "2026-11-03",
  },
];
export const PODCAST_PATHS = [
  "/",
  "/episodes",
  ...EPISODES.map((e) => `/episodes/${e.slug}`),
  "/clips",
  "/about",
  "/contact",
  "/notes",
  ...NOTES.map((n) => `/notes/${n.slug}`),
  "/site-privacy",
  "/site-terms",
];
export const episodeUrl = (e: Episode) =>
  `https://open.spotify.com/episode/${e.spotifyId}`;
export const formatDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-IE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Dublin",
  });
export const contactUrl = (format: string) =>
  `https://wa.me/${BOOKING.whatsapp}?text=${encodeURIComponent(`Hi VANO Podcast — I’d like to discuss a ${format} episode. My name and business: `)}`;
const SHOW_ID = `${ORIGIN}/#show`;
const ORG_ID = `${ORIGIN}/#organization`;
const SITE_ID = `${ORIGIN}/#website`;
const hostRefs = () => HOSTS.map((h) => ({ "@id": h.id }));
export const episodeGuests = (e: Episode) => e.guest.split(" & ");
export const episodeKeywords = (e: Episode) => [
  ...episodeGuests(e),
  ...(e.company ? [e.company] : []),
  ...e.topics,
];
export const GUEST_KEYWORDS = [
  ...new Set(
    EPISODES.flatMap((e) => [
      ...episodeGuests(e),
      ...(e.company ? [e.company] : []),
    ]),
  ),
];
export function hostSchemas() {
  return HOSTS.map((h) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": h.id,
    name: h.name,
    jobTitle: "Podcast co-host",
    url: ORIGIN + "/about",
    worksFor: { "@id": ORG_ID },
    workLocation: { "@type": "Place", name: SHOW.city },
    sameAs: h.sameAs.length ? h.sameAs : undefined,
  }));
}
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SHOW.name,
    url: ORIGIN + "/",
    description: SHOW.tagline,
    logo: {
      "@type": "ImageObject",
      url: ORIGIN + "/podcast/show.jpg",
      width: 640,
      height: 640,
    },
    image: ORIGIN + SHOW.shareImage,
    founder: hostRefs(),
    areaServed: "IE",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Galway",
      addressRegion: "County Galway",
      addressCountry: "IE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "guest bookings",
      url: ORIGIN + "/contact",
      availableLanguage: "English",
    },
    sameAs: [
      SHOW.spotify,
      SHOW.apple,
      SHOW.youtube,
      SHOW.amazon,
      SHOW.instagram,
    ],
  };
}
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SHOW.name,
    alternateName: "The VANO Podcast",
    url: ORIGIN + "/",
    description: SHOW.tagline,
    inLanguage: "en-IE",
    publisher: { "@id": ORG_ID },
    about: { "@id": SHOW_ID },
  };
}
function guestSchemas(e: Episode) {
  return episodeGuests(e).map((name) => {
    const host = HOSTS.find((h) => h.name === name);
    if (host) return { "@id": host.id };
    const profiles = e.links
      .filter((l) => l.label.startsWith(name))
      .map((l) => l.url);
    return {
      "@type": "Person",
      name,
      worksFor: e.company
        ? { "@type": "Organization", name: e.company, url: e.companyUrl }
        : undefined,
      sameAs: profiles.length ? profiles : undefined,
    };
  });
}
export function episodeSchema(e: Episode) {
  const url = `${ORIGIN}/episodes/${e.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    "@id": `${url}#episode`,
    name: e.title,
    description: e.description,
    episodeNumber: e.number,
    datePublished: e.date,
    timeRequired: e.duration,
    duration: e.duration,
    inLanguage: "en-IE",
    isAccessibleForFree: true,
    keywords: episodeKeywords(e).join(", "),
    url,
    mainEntityOfPage: url,
    image: `${ORIGIN}${e.image}`,
    sameAs: [
      episodeUrl(e),
      ...(e.youtubeId
        ? [`https://www.youtube.com/watch?v=${e.youtubeId}`]
        : []),
    ],
    partOfSeries: {
      "@id": SHOW_ID,
      "@type": "PodcastSeries",
      name: SHOW.name,
    },
    author: hostRefs(),
    publisher: { "@id": ORG_ID },
    about: e.company
      ? { "@type": "Organization", name: e.company, url: e.companyUrl }
      : undefined,
    mentions: guestSchemas(e),
    audio: {
      "@type": "AudioObject",
      name: e.title,
      embedUrl: `https://open.spotify.com/embed/episode/${e.spotifyId}`,
      url: episodeUrl(e),
      duration: e.duration,
    },
    video:
      e.youtubeId && e.youtubeUploaded
        ? {
            "@type": "VideoObject",
            name: `${e.title} — ${SHOW.name} episode ${e.number}`,
            description: e.description,
            thumbnailUrl: `${ORIGIN}${e.image}`,
            uploadDate: e.youtubeUploaded,
            duration: e.duration,
            embedUrl: `https://www.youtube.com/embed/${e.youtubeId}`,
            url: `https://www.youtube.com/watch?v=${e.youtubeId}`,
          }
        : undefined,
  };
}
export function seriesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": SHOW_ID,
    name: SHOW.name,
    url: ORIGIN + "/",
    description: SHOW.tagline,
    inLanguage: "en-IE",
    image: ORIGIN + "/podcast/show.jpg",
    webFeed: SHOW.feed,
    genre: SHOW.genres,
    keywords: SHOW_KEYWORDS.join(", "),
    isAccessibleForFree: true,
    startDate: EPISODES[EPISODES.length - 1].date,
    author: HOSTS.map((h) => ({
      "@type": "Person",
      "@id": h.id,
      name: h.name,
      sameAs: h.sameAs.length ? h.sameAs : undefined,
    })),
    publisher: { "@id": ORG_ID },
    locationCreated: { "@type": "Place", name: SHOW.city },
    sameAs: [
      SHOW.spotify,
      SHOW.apple,
      SHOW.youtube,
      SHOW.amazon,
      SHOW.instagram,
    ],
    episode: EPISODES.map(episodeSchema),
  };
}

export type ListenerComment = {
  quote: string;
  platform: string;
  sourceUrl: string;
};
// Only genuine supplied/verified comments belong here. Do not store author
// names or avatars in the public bundle; a CSS blur alone is not redaction.
export const LISTENER_COMMENTS: ListenerComment[] = [];

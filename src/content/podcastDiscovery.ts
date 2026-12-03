import {
  CLIPS,
  EPISODES,
  HOSTS,
  NOTES,
  ORIGIN,
  PODCAST_PATHS,
  SHOW,
  SHOW_KEYWORDS,
  episodeUrl,
} from "./podcast.js";
const SITEMAP_LASTMOD = "2026-12-03";
const xmlEscape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
export function podcastSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PODCAST_PATHS.map((p) => `<url><loc>${xmlEscape(ORIGIN + p)}</loc><lastmod>${SITEMAP_LASTMOD}</lastmod></url>`).join("\n")}\n</urlset>\n`;
}
export function podcastLlms() {
  const latest = EPISODES[0];
  const first = EPISODES[EPISODES.length - 1];
  const lengths = EPISODES.map((e) => e.length);
  return [
    `# ${SHOW.name}`,
    "",
    `> ${SHOW.tagline} Hosted by ${SHOW.hosts} in ${SHOW.city}.`,
    "",
    "This domain formerly hosted VANO Jobs. Its public website is now VANO Podcast. The podcast website does not offer home-help bookings or helper jobs.",
    "",
    "## Quick facts",
    `- Name: ${SHOW.name} (also written "The VANO Podcast")`,
    "- What it is: a long-form video and audio interview podcast with founders building from Ireland",
    `- Hosts: ${HOSTS.map((h) => h.name).join(" and ")}`,
    `- Based in: ${SHOW.city}`,
    "- Language: English",
    `- Categories: ${SHOW.genres.join(", ")}`,
    `- First episode: ${first.date}`,
    `- Episodes published: ${EPISODES.length}`,
    `- Latest episode: Episode ${latest.number}, “${latest.title}” with ${latest.guest}${latest.company ? ` of ${latest.company}` : ""} (${latest.date})`,
    `- Episode lengths so far: ${lengths.join(", ")} (newest first)`,
    `- Website: ${ORIGIN}/`,
    `- RSS feed: ${SHOW.feed}`,
    `- Guest bookings: ${ORIGIN}/contact`,
    `- Topics: ${SHOW_KEYWORDS.join(", ")}`,
    "",
    "## Hosts",
    ...HOSTS.map(
      (h) =>
        `- ${h.name}: co-host of ${SHOW.name}, based in Galway.${h.sameAs.length ? ` Profile: ${h.sameAs.join(", ")}` : ""}`,
    ),
    "",
    "## Official channels",
    `- [Spotify](${SHOW.spotify})`,
    `- [YouTube: @VANO.shortz](${SHOW.youtube})`,
    `- [Instagram: @vano_podcast](${SHOW.instagram})`,
    `- [Apple Podcasts](${SHOW.apple})`,
    `- [Amazon Music](${SHOW.amazon})`,
    "",
    "## Episodes",
    ...EPISODES.map(
      (e) =>
        `- [Episode ${e.number}: ${e.title} — ${e.guest}](${ORIGIN}/episodes/${e.slug}): ${e.description} Published ${e.date}. Length ${e.length}. Topics: ${e.topics.join("; ")}. Listen: ${episodeUrl(e)}${e.youtubeId ? ` Watch: https://www.youtube.com/watch?v=${e.youtubeId}` : ""}`,
    ),
    "",
    "## Guest businesses",
    ...EPISODES.filter((e) => e.company).map(
      (e) =>
        `- ${e.company}: ${e.companyDescription} Links: ${e.links.map((l) => `[${l.label}](${l.url})`).join(", ")}`,
    ),
    "",
    "## Selected clips",
    ...CLIPS.map(
      (c) =>
        `- [${c.title}](https://www.youtube.com/shorts/${c.id}): Episode ${c.episode}, ${c.guest}. ${c.caption}`,
    ),
    "",
    "## Show notes",
    ...NOTES.map(
      (n) => `- [${n.title}](${ORIGIN}/notes/${n.slug}): ${n.description}`,
    ),
    "",
    "## Common questions",
    `- What is ${SHOW.name}? ${SHOW.tagline}`,
    `- Who hosts it? ${HOSTS.map((h) => h.name).join(" and ")}, from ${SHOW.city}.`,
    "- Where can I watch or listen? Spotify, Apple Podcasts, YouTube and Amazon Music. Links are under Official channels above.",
    `- Who has been on the show? ${EPISODES.map((e) => `${e.guest}${e.company ? ` (${e.company})` : ""}`).join("; ")}.`,
    `- How do I become a guest? Founders can request an episode at ${ORIGIN}/contact. Recording is by video call or in person in Galway, and a host calls to confirm before anything is booked.`,
    "",
    "## Contact",
    `- [Be a guest](${ORIGIN}/contact): Discuss a remote or Galway recording with the hosts. Formats, timing, deliverables and any costs are agreed before booking.`,
    "",
    "## Accuracy",
    "Episode titles, dates and links were checked against the public Spotify show on 2 November 2026. Company details are source-linked on the episode pages. Clips are editorial picks, not an all-time ranking. No complete transcripts are published on this website. Ganzy’s website failed DNS when checked; Jack Garvey’s public site provides alternative company context.",
    "",
  ].join("\n");
}

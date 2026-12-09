import { ExternalLink } from "lucide-react";
import { Page } from "../ui/Content";

const sources = [
  {
    name: "Malawi-Music.com",
    url: "https://www.malawi-music.com/",
    description:
      "A Malawi-focused music platform featuring songs, artists, albums, playlists, music charts and new releases. Its catalogue includes contemporary Malawian hip-hop, Afrobeat, dancehall, gospel and reggae. Artist pages and song listings make it a useful starting point for identifying recordings and performers.",
  },
  {
    name: "Malawi Sounds",
    url: "https://www.malawisounds.com/",
    description:
      "A local online music platform featuring Malawian songs, featured artists and music-related news. The website includes music content with streaming and download options, and can help identify local recordings and performers.",
  },
  {
    name: "JustMalawi",
    url: "https://justmalawi.com/",
    description:
      "A Malawian music discovery website featuring songs, artist profiles, albums, music charts, videos and genre-based browsing. It provides another catalogue for exploring established and emerging Malawian artists and releases.",
  },
  {
    name: "MalawiTunes",
    url: "https://malawitunes.com/",
    description:
      "A music-sharing and discovery platform focused on promoting Malawian music and talent. Its stated services include artist music uploads, song discovery, streaming and downloads, with content across gospel, hip-hop, Afrobeat and traditional music.",
  },
  {
    name: "Malawian Music",
    url: "https://music.malawian.com/",
    description:
      "An online music catalogue featuring trending music, featured artists and new releases. It can be used to discover contemporary Malawian songs and identify artists for further catalogue research.",
  },
];

const copy = {
  English: {
    title: "Malawian Music Sources",
    eyebrow: "Music source directory",
    intro: "Online platforms and digital resources for discovering and researching Malawian music.",
    websites: "Online music platforms and sources",
    visit: "Visit website",
    about: "Using this directory",
    guidance:
      "These platforms are starting points for identifying Malawian music, artists, albums and relevant industry contacts. This list may expand as additional music archives, artist platforms, labels, distributors and cultural collections are identified.",
    note: "Platform content and availability may change over time. Descriptions are based on publicly available website information reviewed during preparation and should be reconfirmed directly with each platform.",
  },
  Chichewa: {
    title: "Magwero a Nyimbo za ku Malawi",
    eyebrow: "Mndandanda wa magwero a nyimbo",
    intro:
      "Mawebusaiti ndi malo opezeka pa intaneti ofufuzira ndi kudziwa zambiri za nyimbo za ku Malawi.",
    websites: "Mawebusaiti a nyimbo",
    visit: "Pitani patsamba",
    about: "Mmene mungagwiritsire ntchito mndandandawu",
    guidance:
      "Mawebusaitiwa ndi poyambira kufufuza nyimbo, oyimba, ma album ndi anthu ogwira ntchito pa nyimbo za ku Malawi. Mndandandawu ukhoza kuwonjezeka pamene magwero ena apezeka.",
    note: "Zomwe zili pamasambawa ndi kupezeka kwake zingasinthe. Mafotokozedwe ayenera kutsimikizidwanso mwachindunji pa tsamba lililonse.",
  },
  Français: {
    title: "Sources de musique malawite",
    eyebrow: "Répertoire des sources musicales",
    intro:
      "Plateformes en ligne et ressources numériques pour découvrir et étudier la musique malawite.",
    websites: "Plateformes et sources musicales en ligne",
    visit: "Visiter le site",
    about: "Utilisation de ce répertoire",
    guidance:
      "Ces plateformes constituent un point de départ pour identifier la musique, les artistes, les albums malawites et les contacts du secteur. Cette liste pourra être enrichie à mesure que d’autres archives, plateformes d’artistes, labels, distributeurs et collections culturelles seront identifiés.",
    note: "Le contenu et la disponibilité des plateformes peuvent évoluer. Les descriptions reposent sur des informations accessibles au public et doivent être vérifiées directement auprès de chaque plateforme.",
  },
} as const;

export function Sources({ language }: { language: string }) {
  const text =
    language === "Français"
      ? copy.Français
      : language === "Chichewa"
        ? copy.Chichewa
        : copy.English;

  return (
    <Page title={text.title} eyebrow={text.eyebrow} aside={`${sources.length} sources`}>
      <p className="sources-intro">{text.intro}</p>
      <section className="sources-section" aria-labelledby="sources-list-title">
        <h2 id="sources-list-title">{text.websites}</h2>
        <div className="source-grid">
          {sources.map((source, index) => (
            <article className="source-card" key={source.url}>
              <span className="source-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{source.name}</h3>
              <p>{source.description}</p>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${text.visit}: ${source.name} (${source.url})`}
              >
                <span>
                  <small>{text.visit}</small>
                  <br />
                  {source.url}
                </span>
                <ExternalLink size={20} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="sources-guidance">
        <h2>{text.about}</h2>
        <p>{text.guidance}</p>
        <p>
          <strong>Note:</strong> {text.note}
        </p>
      </section>
    </Page>
  );
}

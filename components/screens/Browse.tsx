import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { catalogue } from "../../lib/catalogue";
import { tracks, cultureCards } from "../../src/appData";
import type { Screen } from "../../src/appData";
import { Icon, AppButton, PlayButtonPlain } from "../ui/Controls";
import { Page } from "../ui/Content";
import ArtistCard from "../cards/ArtistCard";
import MusicCard from "../cards/MusicCard";

export function Genres({ onSelect }: { onSelect: (s: string) => void }) {
  return (
    <Page
      title="Every rhythm has a story"
      eyebrow="Browse genres"
      aside={`${catalogue.genres.length} genres · ${catalogue.tracks.length} tracks`}
    >
      <div className="genre-grid">
        {catalogue.genres.map(({ name, description, color }) => (
          <button
            className="genre-card"
            style={{ "--genre": color } as React.CSSProperties}
            onClick={() => onSelect(name)}
            key={name}
          >
            <div className="genre-pattern" />
            <div>
              <b>{name}</b>
              <small>{description}</small>
            </div>
            <span className="genre-arrow-button" aria-hidden="true">
              <ArrowRight size={22} strokeWidth={2} />
            </span>
          </button>
        ))}
      </div>
    </Page>
  );
}

export function Tracks({ title, onPlay }: { title: string; onPlay: (i: number) => void }) {
  const collectionTracks = tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => title === "Featured playlists" || track.genre === title);
  const collection = title === "Afro-fusion" ? "Sounds of the Lake" : title;
  return (
    <Page
      title={collection}
      eyebrow="Collection"
      aside={`${collectionTracks.length} tracks · Swipe to explore`}
    >
      <div className="collection-intro">
        <div>
          <span className="badge">Editor’s pick · Start here</span>
          <p>From village strings to city studios—songs shaped by movement, memory and home.</p>
        </div>
        <AppButton
          kind="primary"
          icon="play"
          onClick={() => {
            const firstTrack = collectionTracks[0];
            if (firstTrack) onPlay(firstTrack.index);
          }}
          disabled={collectionTracks.length === 0}
        >
          Play collection
        </AppButton>
      </div>
      {collectionTracks.length > 0 ? (
        <div className="track-grid">
          {collectionTracks.map(({ track, index }, i) => (
            <MusicCard track={track} index={index} order={i + 1} onPlay={onPlay} key={track.id} />
          ))}
        </div>
      ) : (
        <p className="empty-collection">No cleared tracks are available in this genre yet.</p>
      )}
    </Page>
  );
}

export function Artists({ onArtist }: { onArtist: (artistId: string) => void }) {
  const [query, setQuery] = useState("");
  const artists = catalogue.artists
    .map((artist) => {
      const artistTracks = tracks.filter((track) => track.artistId === artist.id);
      return {
        artist,
        artistTracks,
        genres: [...new Set(artistTracks.map((track) => track.genre))],
      };
    })
    .filter(({ artistTracks }) => artistTracks.length > 0)
    .sort((left, right) => left.artist.name.localeCompare(right.artist.name));
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredArtists = artists.filter(({ artist, genres }) =>
    `${artist.name} ${genres.join(" ")}`.toLocaleLowerCase().includes(normalizedQuery),
  );
  const artistCount = normalizedQuery
    ? `${filteredArtists.length} of ${artists.length} artists`
    : `A–Z · ${artists.length} artists`;

  return (
    <Page title="Voices of the warm heart" eyebrow="Artist directory" aside={artistCount}>
      <div className="artist-directory-search">
        <Icon name="search" size={24} />
        <input
          type="search"
          aria-label="Search artists by name or genre"
          placeholder="Search artists by name or genre"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear artist search">
            Clear
          </button>
        )}
      </div>
      {filteredArtists.length > 0 ? (
        <div className="artist-grid">
          {filteredArtists.map(({ artist, artistTracks, genres }) => {
            const imageSrc =
              artist.id === "Gwamba" ? "/images/gwamba-portrait.jpg" : "/images/sample-cover.svg";

            return (
              <button
                className="artist-card"
                onClick={() => onArtist(artist.id)}
                key={artist.id}
                aria-label={`View ${artist.name}, ${genres.join(", ")}, ${artistTracks.length} tracks`}
              >
                <ArtistCard
                  name={artist.name}
                  genre={genres.join(" · ") || "Malawian music"}
                  imageSrc={imageSrc}
                  className="h-full w-full"
                />
              </button>
            );
          })}
        </div>
      ) : (
        <p className="empty-collection">No artists match "{query}". Try another name or genre.</p>
      )}
    </Page>
  );
}

export function Artist({
  artistId,
  onPlay,
}: {
  artistId: string | null;
  onPlay: (i: number) => void;
}) {
  const artist = catalogue.artists.find((item) => item.id === artistId);
  if (!artist) {
    return (
      <Page title="Artist unavailable" eyebrow="Artist profile" aside="Return to the directory">
        <p className="empty-collection">
          Choose an artist from the directory to view their tracks.
        </p>
      </Page>
    );
  }

  const artistTracks = tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => track.artistId === artist.id);
  const genres = [...new Set(artistTracks.map(({ track }) => track.genre))];
  return (
    <div className="artist-profile">
      <section className="artist-hero">
        <div className="artist-art p-6">
          <img
            src="/images/faith-mussa-portrait.jpg"
            alt="Artist spotlight portrait, credited to Faith Mussa"
            className="rounded-2xl"
          />
          <span className="photo-label">Artist portrait · {artist.name}</span>
        </div>
        <div className="artist-copy">
          <span className="eyebrow light">Artist spotlight</span>
          <h1>{artist.name}</h1>
          <div className="bg-[#1A5E37] py-3 px-6 rounded-full pb-3 text-base text-white font-[700]">
            {genres.map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>
          <p className="text-[20px]">
            Explore {artist.name}&apos;s sound through {artistTracks.length} rights-cleared track
            {artistTracks.length === 1 ? "" : "s"} in the local collection.
          </p>
          <button
            type="button"
            className="artist-hero-play"
            aria-label={`Play ${artist.name} mix`}
            onClick={() => {
              const firstTrack = artistTracks[0];
              if (firstTrack) onPlay(firstTrack.index);
            }}
          >
            <img src="/buttons/AppButtonPlay.svg" alt="" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="profile-tracks">
        <div className="section-heading">
          <h2>Tracks</h2>
          <span>Tap to play</span>
        </div>
        {artistTracks.length > 0 ? (
          <div className="track-grid artist-track-grid">
            {artistTracks.map(({ track, index }, i) => (
              <MusicCard track={track} index={index} order={i + 1} onPlay={onPlay} key={track.id} />
            ))}
          </div>
        ) : (
          <p className="empty-collection">No cleared tracks are available for this artist yet.</p>
        )}
      </section>
    </div>
  );
}

export function Culture({ go }: { go: (s: Screen) => void }) {
  const [storyTitle, storyType, storyDescription] = cultureCards[2];
  const [, languageType, languageDescription] = cultureCards[4];
  const [historyTitle, historyType, historyDescription] = cultureCards[5];

  return (
    <Page
      title="Culture Corner"
      eyebrow="Malawian experience"
      aside="Tap a story · Hear a word · Play an instrument"
      className="culture-page"
    >
      <section className="relative flex aspect-[5.02/1] h-auto min-h-[184px] items-center overflow-hidden rounded-[17px] border-0 bg-[#1a5e37] bg-[url('/app-illustrations/CultureCornerScreen/MalwianRythmBg.svg')] bg-cover bg-center bg-no-repeat px-[clamp(30px,2.7cqw,52px)] py-[clamp(28px,4.7cqw,52px)] max-[560px]:aspect-auto max-[560px]:min-h-[210px] max-[560px]:px-5 max-[560px]:py-6">
        <div className="relative z-[1] max-w-full max-[560px]:w-auto">
          <span className="eyebrow light !text-[11px] !leading-[1.2]">Interactive experience</span>
          <h2 className="mb-[5px] mt-[2px] text-[52px] leading-[1.08]">
            Make a Malawian rhythm
          </h2>
          <p className="my-4 max-w-[650px] text-xl leading-[1.4] text-[rgba(255,255,255,0.88)]">
            Tap kalimba keys, layer ngoma drums and shake the beat. No musical experience needed.
          </p>
          <button
            type="button"
            className="inline-flex py-6 px-12 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-0 bg-[#f2b83d]  text-[18px] font-bold text-[#111711] shadow-[0_8px_24px_rgba(243,183,43,0.14)] transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.965]"
            onClick={() => go("instrument")}
          >
            <Icon name="play" size={14} />
            <span>Open instrument playground</span>
          </button>
        </div>
      </section>
      <div className="culture-board">
        <article className="culture-card culture-story">
          <div>
            <span className="culture-type">{storyType}</span>
            <h2>{storyTitle}</h2>
            <p>{storyDescription}</p>
            <span className="culture-explore">
              Explore
              <span className="culture-arrow">→</span>
            </span>
          </div>
        </article>
        <article className="culture-card culture-map">
          <img
            className="culture-map-art"
            src="/app-illustrations/CultureCornerScreen/TapARegion.png"
            alt=""
            aria-hidden="true"
          />
          <div className="culture-map-copy">
            <span className="culture-type">Music map</span>
            <h2>Tap a region</h2>
            <p>Discover the sounds, dances and languages connected to place.</p>
            <span className="culture-explore">Explore</span>
          </div>
          <span className="culture-arrow">→</span>
        </article>
        <div className="culture-small-grid">
          <article className="culture-card culture-small">
            <span className="culture-type">{languageType}</span>
            <h2>Language &amp; greeting</h2>
            <p>{languageDescription}</p>
            <span className="culture-explore">
              Explore
              <span className="culture-arrow">→</span>
            </span>
          </article>
          <article className="culture-card culture-small">
            <span className="culture-type">{historyType}</span>
            <h2>{historyTitle}</h2>
            <p>{historyDescription}</p>
            <span className="culture-explore">
              Explore
              <span className="culture-arrow">→</span>
            </span>
          </article>
        </div>
      </div>
    </Page>
  );
}

export function Instrument({ onBackToMusic, notify }: any) {
  const [hits, setHits] = useState<string[]>([]);
  const hit = (s: string) => {
    setHits((h) => [...h.slice(-5), s]);
    notify(`${s} added to your rhythm`);
  };
  return (
    <Page
      title="Your hands. Your rhythm."
      eyebrow="Instrument playground"
      aside="Touch sounds use gentle sampled Malawian instruments"
    >
      <div className="instrument-stage">
        <section className="kalimba">
          <h2>Kalimba</h2>
          <p>Tap the metal keys</p>
          <div className="kalimba-board">
            {["G", "C", "E", "A", "C", "F", "D", "B", "G"].map((n, i) => (
              <button
                key={i}
                onClick={() => hit(`Kalimba ${n}`)}
                style={{ height: `${170 + Math.abs(4 - i) * 18}px` }}
              >
                <span>{n}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="drums">
          <h2>Ngoma drums</h2>
          <p>Build the heartbeat</p>
          <div>
            <button onClick={() => hit("Deep ngoma")}>
              <i />
              <span>Deep</span>
            </button>
            <button onClick={() => hit("Open ngoma")}>
              <i />
              <span>Open</span>
            </button>
            <button onClick={() => hit("High ngoma")}>
              <i />
              <span>High</span>
            </button>
          </div>
        </section>
      </div>
      <div className="rhythm-strip">
        <div>
          <span className="live-dot" />
          <b>Your rhythm</b>
          <small>{hits.length ? hits.join(" · ") : "Tap an instrument to begin"}</small>
        </div>
        <AppButton disabled={!hits.length} onClick={() => setHits([])}>
          Clear
        </AppButton>
        <AppButton kind="primary" icon="genres" onClick={onBackToMusic}>
          Back to music
        </AppButton>
      </div>
    </Page>
  );
}

export function Search({
  query,
  setQuery,
  onTogglePlayback,
  onArtist,
  currentTrackIndex,
  playing,
}: {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  onTogglePlayback: (index: number) => void;
  onArtist: (artistId: string) => void;
  currentTrackIndex: number;
  playing: boolean;
}) {
  const keys = [
    "Q",
    "W",
    "E",
    "R",
    "T",
    "Y",
    "U",
    "I",
    "O",
    "P",
    "A",
    "S",
    "D",
    "F",
    "G",
    "H",
    "J",
    "K",
    "L",
    "Z",
    "X",
    "C",
    "V",
    "B",
    "N",
    "M",
    "SPACE",
    "⌫",
  ];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const hasQuery = normalizedQuery.length > 0;
  const trackMatches = tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) =>
      `${track.title} ${track.artist} ${track.genre}`.toLocaleLowerCase().includes(normalizedQuery),
    );
  const artistMatches = catalogue.artists
    .filter((artist) => artist.name.toLocaleLowerCase().includes(normalizedQuery))
    .sort((left, right) => left.name.localeCompare(right.name));
  const suggestions = [
    catalogue.genres[0]?.name,
    catalogue.genres[1]?.name,
    catalogue.artists[0]?.name,
  ].filter((suggestion): suggestion is string => Boolean(suggestion));
  const matchCount = trackMatches.length + artistMatches.length;
  return (
    <Page title="Find a sound" eyebrow="Search the collection" aside="Tracks · Artists · Genres">
      <div className="search-box">
        <Icon name="search" size={40} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type an artist, track or genre…"
        />
        <button onClick={() => setQuery("")}>Clear</button>
      </div>
      <div className="search-layout">
        <div className="keyboard" aria-label="On-screen keyboard">
          {keys.map((k) => (
            <button
              className={k === "SPACE" ? "space" : ""}
              key={k}
              onClick={() =>
                k === "⌫"
                  ? setQuery((query as string).slice(0, -1))
                  : setQuery((query as string) + (k === "SPACE" ? " " : k.toLowerCase()))
              }
            >
              {k === "SPACE" ? "space" : k}
            </button>
          ))}
        </div>
        <div className="search-results">
          {!hasQuery ? (
            <div className="empty-state">
              <span className="search-rings">
                <Icon name="search" size={44} />
              </span>
              <h3>What do you feel like hearing?</h3>
              <p>Try “lake”, “gospel” or an artist’s name.</p>
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button onClick={() => setQuery(s)} key={s}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="result-head">
                <span>Instant results</span>
                <b>{matchCount} matches</b>
              </div>
              {matchCount === 0 ? (
                <p className="empty-collection">No tracks or artists match “{query}”.</p>
              ) : (
                <>
                  {trackMatches.length > 0 && (
                    <>
                      <p className="text-2xl font-[700] uppercase mb-3 text-[#EEAE42]">Tracks</p>
                      {trackMatches.map(({ track, index }) => (
                        <div className="result-row search-track-row" key={track.id}>
                          <span className="search-track-copy flex flex-col gap-1">
                            <b className="truncate">{track.title}</b>
                            <small>
                              {track.artist} · {track.genre}
                            </small>
                          </span>
                          <PlayButtonPlain
                            playing={playing && currentTrackIndex === index}
                            trackTitle={track.title}
                            onClick={() => onTogglePlayback(index)}
                          />
                        </div>
                      ))}
                    </>
                  )}
                  {artistMatches.length > 0 && (
                    <>
                      <h3>Artists</h3>
                      {artistMatches.map((artist) => (
                        <button
                          className="result-row"
                          onClick={() => onArtist(artist.id)}
                          key={artist.id}
                        >
                          <span className="result-avatar">
                            {artist.name
                              .split(/\s+/)
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join("")
                              .toUpperCase()}
                          </span>
                          <span>
                            <b>{artist.name}</b>
                            <small>
                              {tracks.filter((track) => track.artistId === artist.id).length} tracks
                              in the collection
                            </small>
                          </span>
                          <span className="round-arrow">→</span>
                        </button>
                      ))}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </Page>
  );
}

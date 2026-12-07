import React, { useState } from "react";
import { catalogue } from "../../lib/catalogue";
import { tracks, cultureCards } from "../../src/appData";
import type { Screen } from "../../src/appData";
import { Icon, AppButton } from "../ui/Controls";
import { Page } from "../ui/Content";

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
            <img
              className="genre-arrow-button"
              src="/buttons/ArrowButton.svg"
              alt=""
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </Page>
  );
}

export function Tracks({ title, onPlay }: { title: string; onPlay: (i: number) => void }) {
  const collectionTracks = tracks.map((track, index) => ({ track, index })).filter(
    ({ track }) => title === "Featured playlists" || track.genre === title,
  );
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
          {collectionTracks.map(({ track: t, index }, i) => (
            <button className="track-card" onClick={() => onPlay(index)} key={t.title}>
              <div className="album" style={{ "--cover-color": t.color } as React.CSSProperties}>
                <img className="album-art" src={t.coverArt} alt="" />
                <span className="album-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="album-play">
                  <Icon name="play" size={32} />
                </span>
              </div>
              <div className="track-meta">
                <div>
                  <b>{t.title}</b>
                  <small>{t.artist}</small>
                </div>
                <span>{t.length}</span>
              </div>
              <div className="pt-4 border-t border-white/20 w-full flex flex-row gap-3 items-center">
                <span className="text-sm font-bold">{t.genre}</span>
                {t.album && (
                  <>
                    <span className="genre-separator text-sm" aria-hidden="true" />
                    <span className="track-album text-sm">{t.album}</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <p className="empty-collection">No cleared tracks are available in this genre yet.</p>
      )}
    </Page>
  );
}

export function Artists({ onArtist }: { onArtist: (artistId: string) => void }) {
  const artists = catalogue.artists
    .filter((artist) => tracks.some((track) => track.artistId === artist.id))
    .sort((left, right) => left.name.localeCompare(right.name));

  return (
    <Page
      title="Voices of the warm heart"
      eyebrow="Artist directory"
      aside={`A–Z · ${artists.length} artists`}
    >
      <div className="artist-grid">
        {artists.map((artist, i) => {
          const artistTracks = tracks.filter((track) => track.artistId === artist.id);
          const genres = [...new Set(artistTracks.map((track) => track.genre))];

          return (
            <button
              className="artist-card"
              onClick={() => onArtist(artist.id)}
              key={artist.id}
            >
              <div className={`portrait portrait-${i % 6}`}>
                <span>
                  {artist.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </span>
              </div>
              <div>
                <b>{artist.name}</b>
                <small>
                  {genres.join(" · ")} · {artistTracks.length}{" "}
                  {artistTracks.length === 1 ? "track" : "tracks"}
                </small>
              </div>
              <span className="round-arrow">→</span>
            </button>
          );
        })}
      </div>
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
        <p className="empty-collection">Choose an artist from the directory to view their tracks.</p>
      </Page>
    );
  }

  const artistTracks = tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => track.artistId === artist.id);
  const genres = [...new Set(artistTracks.map(({ track }) => track.genre))];
  const initials = artist.name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="artist-profile">
      <section className="artist-hero">
        <div className="artist-art">
          <span>{initials}</span>
          <div className="photo-label">Offline artist · {artist.name}</div>
        </div>
        <div className="artist-copy">
          <span className="eyebrow light">Artist profile</span>
          <h1>{artist.name}</h1>
          <div className="chips">
            {genres.map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>
          <p>
            {artistTracks.length} track{artistTracks.length === 1 ? "" : "s"} by {artist.name} in
            this local music collection.
          </p>
          <AppButton
            kind="primary"
            icon="play"
            onClick={() => {
              const firstTrack = artistTracks[0];
              if (firstTrack) onPlay(firstTrack.index);
            }}
          >
            Play artist mix
          </AppButton>
        </div>
      </section>
      <section className="profile-tracks">
        <div className="section-heading">
          <h2>Tracks</h2>
          <span>Tap to play</span>
        </div>
        {artistTracks.map(({ track, index }, i) => (
          <button className="track-row" onClick={() => onPlay(index)} key={track.id}>
            <span className="row-play">
              <Icon name="play" />
            </span>
            <span className="row-number">0{i + 1}</span>
            <span className="row-main">
              <b>{track.title}</b>
              <small>{track.genre}</small>
            </span>
            <span>{track.length}</span>
            <Icon name="plus" />
          </button>
        ))}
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
      title="More than music"
      eyebrow="Culture corner"
      aside="Tap a story · Hear a word · Play an instrument"
      className="culture-page"
    >
      <section className="culture-feature">
        <div>
          <span className="eyebrow light">Interactive experience</span>
          <h2>Make a Malawian rhythm</h2>
          <p>
            Tap kalimba keys, layer ngoma drums and shake the beat. No musical experience needed.
          </p>
          <AppButton kind="primary" icon="play" onClick={() => go("instrument")}>
            Open instrument playground
          </AppButton>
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
          <span className="culture-map-art" aria-hidden="true">
            <i />
            <i />
          </span>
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
  onPlay,
  onArtist,
}: {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  onPlay: (index: number) => void;
  onArtist: (artistId: string) => void;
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
                      <h3>Tracks</h3>
                      {trackMatches.map(({ track, index }) => (
                        <button
                          className="result-row"
                          onClick={() => onPlay(index)}
                          key={track.id}
                        >
                          <img className="result-cover" src={track.coverArt} alt="" />
                          <span>
                            <b>{track.title}</b>
                            <small>
                              {track.artist} · {track.genre}
                            </small>
                          </span>
                          <span className="row-play">
                            <Icon name="play" />
                          </span>
                        </button>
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
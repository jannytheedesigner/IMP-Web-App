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
            <span className="round-arrow">→</span>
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
              <div className="genre-line">
                <span>{t.genre}</span>
                {t.album && (
                  <>
                    <span className="genre-separator" aria-hidden="true" />
                    <span className="track-album">{t.album}</span>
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

export function Artists({ onArtist }: { onArtist: () => void }) {
  const names = [
    "Faith Mussa",
    "Madalitso Band",
    "Lusubilo Choir",
    "Agorosso",
    "Nyasa Groove",
    "Tiwonge Hango",
  ];
  return (
    <Page title="Voices of the warm heart" eyebrow="Artist directory" aside="A–Z · 38 artists">
      <div className="artist-grid">
        {names.map((name, i) => (
          <button className="artist-card" onClick={onArtist} key={name}>
            <div className={`portrait portrait-${i}`}>
              <span>
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            <div>
              <b>{name}</b>
              <small>{catalogue.genres[i]?.name ?? "Malawi"} · Malawi</small>
            </div>
            <span className="round-arrow">→</span>
          </button>
        ))}
      </div>
    </Page>
  );
}

export function Artist({ onPlay }: { onPlay: (i: number) => void }) {
  return (
    <div className="artist-profile">
      <section className="artist-hero">
        <div className="artist-art">
          <span>FM</span>
          <div className="photo-label">Artist portrait · Faith Mussa</div>
        </div>
        <div className="artist-copy">
          <span className="eyebrow light">Artist spotlight</span>
          <h1>Faith Mussa</h1>
          <div className="chips">
            <span>Afro-soul</span>
            <span>Traditional</span>
            <span>Blantyre</span>
          </div>
          <p>
            A singer, songwriter and one-man band weaving Chewa rhythms, contemporary soul and an
            unmistakably Malawian pulse.
          </p>
          <AppButton kind="primary" icon="play" onClick={() => onPlay(0)}>
            Play artist mix
          </AppButton>
        </div>
      </section>
      <section className="profile-tracks">
        <div className="section-heading">
          <h2>Essential tracks</h2>
          <span>Tap to play</span>
        </div>
        {tracks.slice(0, 4).map((t, i) => (
          <button className="track-row" onClick={() => onPlay(i)} key={t.title}>
            <span className="row-play">
              <Icon name="play" />
            </span>
            <span className="row-number">0{i + 1}</span>
            <span className="row-main">
              <b>{t.title}</b>
              <small>{t.genre}</small>
            </span>
            <span>{t.length}</span>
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

export function Search({ query, setQuery, onPlay, onArtist }: any) {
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
  const hasQuery = query.length > 0;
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
                {["Traditional", "Dance", "Faith Mussa"].map((s) => (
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
                <b>6 matches</b>
              </div>
              <h3>Tracks</h3>
              {tracks.slice(0, 2).map((t, i) => (
                <button className="result-row" onClick={() => onPlay(i)} key={t.title}>
                  <img className="result-cover" src={t.coverArt} alt="" />
                  <span>
                    <b>{t.title}</b>
                    <small>
                      {t.artist} · {t.genre}
                    </small>
                  </span>
                  <span className="row-play">
                    <Icon name="play" />
                  </span>
                </button>
              ))}
              <h3>Artists</h3>
              <button className="result-row" onClick={onArtist}>
                <span className="result-avatar">FM</span>
                <span>
                  <b>Faith Mussa</b>
                  <small>Artist · Blantyre</small>
                </span>
                <span className="round-arrow">→</span>
              </button>
            </>
          )}
        </div>
      </div>
    </Page>
  );
}
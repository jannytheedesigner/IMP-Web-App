import React, { useState } from "react";
import { catalogue } from "../../lib/catalogue";
import { tracks } from "../../src/appData";
import { Icon, AppButton } from "../ui/Controls";
import { Page, PatternArt } from "../ui/Content";

export function Admin({ notify, onExit, onMaintenance }: any) {
  const [tab, setTab] = useState("Settings");
  const tabs = ["Settings", "Library status", "Analytics", "System"];
  return (
    <div className="admin-page">
      <aside>
        <div>
          <span className="sun-logo small" />
          <b>IMP Admin</b>
          <small>Staff controls</small>
        </div>
        {tabs.map((t) => (
          <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
            <Icon
              name={
                t === "Settings"
                  ? "settings"
                  : t === "Library status"
                    ? "list"
                    : t === "Analytics"
                      ? "genres"
                      : "info"
              }
            />
            {t}
          </button>
        ))}
        <AppButton onClick={onExit} icon="close">
          Exit admin
        </AppButton>
      </aside>
      <section>
        <div className="admin-head">
          <div>
            <span className="eyebrow">Administration</span>
            <h1>{tab}</h1>
          </div>
          <span className="status-ok">
            <i />
            System healthy
          </span>
        </div>
        {tab === "Settings" && (
          <div className="settings-grid">
            <AdminField title="Maximum volume" value="85%" type="range" />
            <AdminField title="Idle timeout" value="60 seconds" />
            <AdminField title="Default language" value="English" />
            <AdminField title="Attract screen audio" value="Off" toggle />
            <AdminField title="Preview mode" value="On" toggle />
            <AdminField title="Touch feedback sounds" value="On" toggle />
            <div className="save-panel">
              <div>
                <b>Unsaved changes</b>
                <small>Settings are stored on this kiosk.</small>
              </div>
              <AppButton kind="primary" onClick={() => notify("Settings saved")}>
                Save settings
              </AppButton>
            </div>
          </div>
        )}
        {tab === "Library status" && (
          <div className="admin-content">
            <div className="stat-grid">
              <Stat n="126" l="Tracks ready" />
              <Stat n="38" l="Artists" />
              <Stat n="2" l="Files need attention" warn />
              <Stat n="12.4 GB" l="Storage used" />
            </div>
            <h2>Library health</h2>
            {tracks.slice(0, 4).map((t, i) => (
              <div className="library-row" key={t.title}>
                <span className={i === 2 ? "dot-warn" : "dot-ok"} />
                <span>
                  <b>{t.title}</b>
                  <small>
                    {t.artist} · MP3 · {i === 2 ? "Missing artwork" : "Ready"}
                  </small>
                </span>
                <button>{i === 2 ? "Review" : "Enabled"}</button>
              </div>
            ))}
          </div>
        )}
        {tab === "Analytics" && (
          <div className="admin-content">
            <div className="stat-grid">
              <Stat n="1,284" l="Total sessions" />
              <Stat n="3:42" l="Avg. session" />
              <Stat n="M’mbalame" l="Top track" />
              <Stat n="Afro-fusion" l="Top genre" />
            </div>
            <div className="analytics-chart">
              <h2>Busiest hours</h2>
              <div>
                {[18, 33, 44, 72, 91, 67, 48, 28].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }}>
                    <span>{10 + i}:00</span>
                  </i>
                ))}
              </div>
            </div>
            <AppButton icon="list" onClick={() => notify("Analytics export prepared for USB")}>
              Export to USB
            </AppButton>
          </div>
        )}
        {tab === "System" && (
          <div className="system-actions">
            <button onClick={onMaintenance}>
              <Icon name="info" size={38} />
              <span>
                <b>Maintenance mode</b>
                <small>Pause the public experience safely</small>
              </span>
            </button>
            <button onClick={() => notify("Restart scheduled")}>
              <Icon name="settings" size={38} />
              <span>
                <b>Restart app</b>
                <small>Playback will stop briefly</small>
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export function AdminField({ title, value, type, toggle }: any) {
  return (
    <div className="admin-field">
      <div>
        <b>{title}</b>
        <small>{value}</small>
      </div>
      {type === "range" ? (
        <input type="range" defaultValue="85" />
      ) : toggle ? (
        <span className="toggle on">
          <i />
        </span>
      ) : (
        <button>
          {value}
          <span>⌄</span>
        </button>
      )}
    </div>
  );
}

export function Stat({ n, l, warn }: any) {
  return (
    <div className={`stat ${warn ? "warn" : ""}`}>
      <b>{n}</b>
      <span>{l}</span>
    </div>
  );
}

export function Maintenance({ onReturn }: any) {
  return (
    <div className="maintenance">
      <span className="sun-logo giant" />
      <span className="eyebrow light">A short interlude</span>
      <h1>We’ll be back in a moment.</h1>
      <p>The music is taking a quick rest while our team prepares the experience.</p>
      <div className="loader-pattern">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <i key={n} />
        ))}
      </div>
      <button onClick={onReturn}>Staff: return to welcome</button>
    </div>
  );
}

export function About() {
  const artists = [...catalogue.artists].sort((left, right) => left.name.localeCompare(right.name));

  return (
    <Page title="Made with Malawi at heart" eyebrow="Credits & about">
      <div className="about-grid">
        <section aria-labelledby="about-imp-title">
          <h2 id="about-imp-title">Integrated Music Platform</h2>
          <p>
            IMP is a touch-first music discovery experience for exploring Malawian artists,
            recordings, genres and cultural stories. Its catalogue and media are bundled locally for
            use in the platform.
          </p>
          <div className="credits">
            <div>
              <span>Development</span>
              <b>UniPod &amp; JannyTheDesigner</b>
            </div>
            <div>
              <span>Music library</span>
              <b>
                {tracks.length} playable recordings across {catalogue.genres.length} genres.
                Playback is limited to catalogue entries marked licensed and non-explicit.
              </b>
            </div>
            <div>
              <span>Local media</span>
              <b>
                Audio, artwork and fonts used by this experience are bundled with the platform; no
                remote media is loaded.
              </b>
            </div>
            <div>
              <span>Culture sources</span>
              <b>
                <a
                  href="https://ich.unesco.org/en/RL/gule-wamkulu-00142"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  UNESCO: Gule Wamkulu
                </a>
                {" · "}
                <a
                  href="https://ich.unesco.org/en/RL/vimbuza-healing-dance-00158"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  UNESCO: Vimbuza
                </a>
                {" · "}
                <a
                  href="https://visitmalawi.mw/about-malawi/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Malawi
                </a>
              </b>
            </div>
          </div>
        </section>
        <section className="about-pattern" aria-labelledby="about-snapshot-title">
          <PatternArt color="#e85d2a" />
          <h2 id="about-snapshot-title">A snapshot of this build</h2>
          <p>
            {catalogue.artists.length} artists · {tracks.length} playable recordings ·{" "}
            {catalogue.culture.length} culture topics
          </p>
        </section>
        <section className="col-span-full" aria-labelledby="artist-credits-title">
          <h2 id="artist-credits-title">Artists in the current catalogue</h2>
          <p>
            These are the artists named in the current catalogue. Track-level credits may also
            include featured performers as shown in each recording title.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {artists.map((artist) => (
              <li
                className="rounded-full border border-white/20 bg-[#1a5e37] px-4 py-2 text-base font-semibold text-[#fff7ed]"
                key={artist.id}
              >
                {artist.name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  );
}

export function DesignSystem() {
  const colors = [
    ["Rising sun", "#F3B72B"],
    ["Malawi red", "#D84232"],
    ["Living green", "#147556"],
    ["Lake blue", "#1496A8"],
    ["Night black", "#101815"],
    ["Warm earth", "#9A5C3E"],
  ];
  return (
    <Page
      title="A warm heart, made touchable"
      eyebrow="IMP interface system"
      aside="1920 × 1080 · Touch-first"
    >
      <div className="system-page">
        <section>
          <h2>Colour</h2>
          <div className="swatches">
            {colors.map((c) => (
              <div style={{ background: c[1] }} key={c[0]}>
                <b>{c[0]}</b>
                <span>{c[1]}</span>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Type & spacing</h2>
          <div className="type-spec">
            <span>Display 84 / 88</span>
            <b>Takulandirani</b>
            <span>Heading 48 / 52</span>
            <h3>Every rhythm has a story</h3>
            <p>Body text begins at 24px for clear standing-distance reading.</p>
          </div>
          <div className="token-row">
            {["8", "16", "24", "32", "48", "64", "96"].map((n) => (
              <span key={n}>
                <i style={{ width: `${n}px` }} />
                {n}
              </span>
            ))}
          </div>
        </section>
        <section>
          <h2>Touch components & states</h2>
          <div className="component-demo">
            <AppButton kind="primary">Primary action</AppButton>
            <AppButton>Secondary</AppButton>
            <AppButton icon="play">Icon + label</AppButton>
            <AppButton disabled>Disabled</AppButton>
            <button className="demo-selected">Selected</button>
            <button className="demo-focus">Focus</button>
          </div>
          <p className="annotation">
            Minimum target 60 × 60px · Primary controls 100px+ · Gaps 16px+ · Press 120ms scale +
            gold glow · Screens transition 280ms · Drawers 320ms
          </p>
        </section>
        <section>
          <h2>Pattern language</h2>
          <div className="pattern-samples">
            <i />
            <i />
            <i />
          </div>
          <p>
            Sun rays, woven diamonds and concentric dance rhythms remain below 12% contrast behind
            text.
          </p>
        </section>
      </div>
    </Page>
  );
}

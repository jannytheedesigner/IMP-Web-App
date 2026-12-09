import React from "react";
import { HERO } from "../../src/appData";
import {
  Globe2,
  ListMusic,
  Mic2,
  Music2,
  Search,
  Sparkles,
} from "lucide-react";
import { Icon } from "../ui/Controls";
import type { Screen } from "../../src/appData";

export function Home({
  language,
  go,
  goFeatured,
  surprise,
}: {
  language: string;
  go: (s: Screen) => void;
  goFeatured: () => void;
  surprise: () => void;
}) {
  const isFrench = language === "Français";
  const tiles = [
    {
      title: isFrench ? "Genres" : "Genres",
      subtitle: isFrench ? "Explorez chaque rythme" : "Find your rhythm",
      icon: Music2,
      color: "tile-genres",
      action: () => go("genres"),
    },
    {
      title: isFrench ? "Artistes" : "Artists",
      subtitle: isFrench ? "Rencontrez les voix" : "Meet the voices",
      icon: Mic2,
      color: "tile-artists",
      action: () => go("artists"),
    },
    {
      title: isFrench ? "Sélections" : "Playlists",
      subtitle: isFrench ? "Commencez ici" : "Start with a story",
      icon: ListMusic,
      color: "tile-playlists",
      action: goFeatured,
    },
    {
      title: isFrench ? "Rechercher" : "Search",
      subtitle: isFrench ? "Trouvez une chanson" : "Find any sound",
      icon: Search,
      color: "tile-search",
      action: () => go("search"),
    },
    {
      title: isFrench ? "Coin culture" : "Culture corner",
      subtitle: isFrench
        ? "Danse, langue, instruments"
        : "Dance, language & instruments",
      icon: Globe2,
      color: "tile-culture",
      action: () => go("culture"),
    },
  ];
  return (
    <div className="home-page mx-auto w-full max-w-[1840px] px-4 py-5 sm:px-6 lg:px-8">
      <section className="welcome-banner relative h-[clamp(230px,28vh,340px)] overflow-hidden rounded-[28px]">
        <img
          className="h-full w-full object-cover [object-position:center_55%]"
          src={HERO}
          alt="Malawian highland landscape"
        />
        <div className="welcome-copy absolute left-[54px] top-1/2 -translate-y-1/2">
          <span className="eyebrow light">
            {isFrench ? "Bienvenue au Malawi" : "Welcome to Malawi"}
          </span>
          <h1 className="my-[6px] text-[clamp(2rem,4vw,58px)]">
            {isFrench ? "Takulandirani, entrez." : "Takulandirani."}
          </h1>
          <p className="text-[21px]">
            {isFrench
              ? "Un pays. Mille rythmes."
              : "One warm heart. A thousand rhythms."}
          </p>
        </div>
        <div className="banner-caption">
          <span>Now showing</span>
          <b>Mulanje after the rain</b>
        </div>
      </section>
      <section className="hub-section py-6">
        <div className="section-heading mb-[18px] flex items-end justify-between">
          <div>
            <span className="eyebrow">Choose your path</span>
            <h2>
              {isFrench
                ? "Que voulez-vous découvrir ?"
                : "What would you like to discover?"}
            </h2>
          </div>
          <span className="gesture-hint">Tap any tile</span>
        </div>
        <div className="hub-grid grid grid-cols-1 gap-[14px]">
          {tiles.map(({ title, subtitle, icon: TileIcon, action, color }) => (
            <button
              key={title}
              className={`hub-tile ${color} flex flex-column items-start justify-between rounded-[18px] p-[18px] text-left`}
              onClick={action}
              aria-label={`${title}: ${subtitle}`}
            >
              <TileIcon size={50} strokeWidth={1.2} />
              <div className="flex flex-row gap-2 w-full">
                <span className="tile-copy">
                  <b>{title}</b>
                  <small>{subtitle}</small>
                </span>
                <img
                  className="ml-auto w-16 h-16"
                  src="/buttons/ArrowButton.svg"
                  alt=""
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
        <div className="home-links mt-[18px] flex justify-end gap-3">
          <button
            onClick={() => go("about")}
            className="flex min-h-[60px] items-center gap-[10px] rounded-full border border-[var(--line)] bg-transparent px-[18px] text-[var(--muted)]"
          >
            <Icon name="info" /> About & credits
          </button>
          <button
            onClick={() => go("sources")}
            className="flex min-h-[60px] items-center gap-[10px] rounded-full border border-[var(--line)] bg-transparent px-[18px] text-[var(--muted)]"
          >
            <Icon name="list" /> Music sources
          </button>
          <button
            onClick={() => go("system")}
            className="flex min-h-[60px] items-center gap-[10px] rounded-full border border-[var(--line)] bg-transparent px-[18px] text-[var(--muted)]"
          >
            <Icon name="settings" /> Interface guide & design system
          </button>
        </div>
      </section>
    </div>
  );
}

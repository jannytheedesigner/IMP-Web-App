import React from "react";
import type { tracks } from "../../src/appData";
import { Icon } from "../ui/Controls";

type MusicTrack = (typeof tracks)[number];

interface MusicCardProps {
  track: MusicTrack;
  index: number;
  order: number;
  onPlay: (index: number) => void;
}

export default function MusicCard({ track, index, order, onPlay }: MusicCardProps) {
  return (
    <button
      className="track-card"
      onClick={() => onPlay(index)}
      aria-label={`Play ${track.title} by ${track.artist}`}
    >
      <div className="album" style={{ "--cover-color": track.color } as React.CSSProperties}>
        <img className="album-art" src={track.coverArt} alt="" />
        <span className="album-number">{String(order).padStart(2, "0")}</span>
        <span className="album-play">
          <Icon name="play" size={32} />
        </span>
      </div>
      <div className="track-meta">
        <div>
          <b>{track.title}</b>
          <small>{track.artist}</small>
        </div>
        <span>{track.length}</span>
      </div>
      <div className="pt-3 border-t border-white/20 w-full flex flex-row gap-3 items-center">
        <span className="text-sm font-bold">{track.genre}</span>
        {track.album && (
          <>
            <span className="genre-separator text-sm" aria-hidden="true" />
            <span className="track-album text-sm">{track.album}</span>
          </>
        )}
      </div>
    </button>
  );
}

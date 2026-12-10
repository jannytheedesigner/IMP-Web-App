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
      className="group relative isolate flex h-auto w-full min-w-0 cursor-pointer flex-col items-center border-0 bg-transparent pt-[clamp(16px,2cqw,32px)] px-[clamp(12px,1.5cqw,24px)] pb-4 text-left active:scale-[0.965] active:shadow-[0_0_0_6px_rgba(243,183,43,0.25)] before:absolute before:inset-0 before:z-[-1] before:bg-[url('/app-illustrations/music-cardbg.svg')] before:bg-[length:100%_100%] before:bg-center before:bg-no-repeat before:content-['']"
      onClick={() => onPlay(index)}
      aria-label={`Play ${track.title} by ${track.artist}`}
    >
      <div className="relative aspect-square h-auto w-full max-w-[288px] overflow-hidden rounded-xl bg-[linear-gradient(55deg,#ea580c,#422006)]">
        <img
          className="absolute inset-0 block size-full object-cover opacity-[0.88] mix-blend-soft-light"
          src={track.coverArt}
          alt=""
        />
        <span className="absolute left-[14px] top-[14px] text-[12px] tracking-[0.14em] text-white">
          {String(order).padStart(2, "0")}
        </span>
        <span className="absolute right-3 bottom-3 z-[1] grid size-[58px] scale-[0.8] place-items-center rounded-full bg-[#f2b83d] text-[#101612] opacity-0 transition-[opacity,transform] duration-[180ms] group-active:scale-100 group-active:opacity-100 group-focus:scale-100 group-focus:opacity-100">
          <Icon name="play" size={32} />
        </span>
      </div>
      <div className="mt-3 flex min-h-16 w-full max-w-[288px] justify-between gap-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <b className="block min-w-0 truncate text-[18px] font-extrabold leading-7 text-[#fff7ed]">
            {track.title}
          </b>
          <small className="text-[14px] font-semibold leading-5 text-[#d6d3d1]">
            {track.artist}
          </small>
        </div>
        <span className="text-[12px] font-semibold leading-5 text-[#d6d3d1]">
          {track.length}
        </span>
      </div>
      <div className="flex w-full items-center gap-3 border-t border-white/20 pt-3 text-sm font-semibold leading-5 text-[#d6d3d1]">
        <span className="text-sm font-bold">{track.genre}</span>
        {track.album && (
          <>
            <span
              className="h-px w-4 flex-none bg-[#fb923c]"
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate">{track.album}</span>
          </>
        )}
      </div>
    </button>
  );
}

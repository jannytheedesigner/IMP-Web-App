
import React from "react";

const icons: Record<string, React.ReactNode> = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
    </>
  ),
  back: (
    <>
      <path d="m14 5-7 7 7 7" />
      <path d="M7 12h13" />
    </>
  ),
  play: <path d="m9 6 10 6-10 6Z" fill="currentColor" />,
  pause: (
    <>
      <path d="M8 6h3v12H8zM14 6h3v12h-3z" fill="currentColor" />
    </>
  ),
  next: (
    <>
      <path d="m7 6 8 6-8 6Z" fill="currentColor" />
      <path d="M17 6v12" />
    </>
  ),
  previous: (
    <>
      <path d="M7 6v12" />
      <path d="m17 6-8 6 8 6Z" fill="currentColor" />
    </>
  ),
  volume: (
    <>
      <path d="M5 10v4h4l5 4V6l-5 4Z" />
      <path d="M17 9c1.5 1.7 1.5 4.3 0 6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.4 2.4 0 1 1 3 2.3c-.8.3-.8 1.2-.8 1.7M12 17h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  access: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M5 9h14M12 7v6M8 21l4-8 4 8" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  genres: (
    <>
      <path d="M5 6h14M5 12h10M5 18h7" />
      <circle cx="19" cy="18" r="2" />
    </>
  ),
  artists: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-5 3.5-7 8-7s7.2 2 8 7" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </>
  ),
  culture: (
    <>
      <path d="M7 20V9a5 5 0 0 1 10 0v11" />
      <path d="M4 20h16M9 10h6M12 5v15" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8Z" />
      <path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  queue: (
    <>
      <path d="M5 7h10M5 12h10M5 17h7" />
      <path d="m17 15 4 3-4 3Z" fill="currentColor" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
};

export function Icon({
  name,
  size = 28,
}: {
  name: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0"
    >
      {icons[name]}
    </svg>
  );
}

export function VolumeControl({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="volume-control" role="group" aria-label="Volume control">
      <Icon name="volume" size={32} />
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        aria-label="Volume"
        aria-valuetext={`${Math.round(value * 100)}%`}
      />
    </div>
  );
}

export function PlayButtonPlain({
  playing,
  trackTitle,
  onClick,
}: {
  playing: boolean;
  trackTitle: string;
  onClick: () => void;
}) {
  const action = playing ? "Pause" : "Play";

  return (
    <button
      type="button"
      className="play-button-plain"
      onClick={onClick}
      aria-label={`${action} ${trackTitle}`}
      aria-pressed={playing}
      title={`${action} ${trackTitle}`}
    >
      <Icon name={playing ? "pause" : "play"} size={26} />
    </button>
  );
}

export function AppButton({
  icon,
  children,
  onClick,
  kind = "secondary",
  className = "",
  disabled = false,
  useImage = false,
  label,
}: {
  icon?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  kind?: string;
  className?: string;
  disabled?: boolean;
  useImage?: boolean;
  label?: string;
}) {
  const assetIcons: Record<string, string> = {
    help: "/buttons/AppButton.svg",
    access: "/buttons/AppButtonAccessibility.svg",
    globe: "/buttons/AppButtonLanguage.svg",
    volume: "/buttons/AppButtonVolume.svg",
  };

  const asset = useImage && icon ? assetIcons[icon] : undefined;

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`touch-btn ${kind} ${className}`}
    >
      {asset ? (
        <img
          className="app-button-art w-full h-full object-contain block"
          src={asset}
          alt=""
          aria-hidden="true"
        />
      ) : (
        icon && <Icon name={icon} />
      )}

      {!asset && children && <span>{children}</span>}
    </button>
  );
}

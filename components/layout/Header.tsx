import React from "react";
import { Speech } from "lucide-react";
import playButtonPlain from "../Buttons/PlayButtonPlain.svg";
import { Icon, IconTextButton, VolumeControl } from "../ui/Controls";

type HeaderProps = {
  onHome: () => void;
  onBack: () => void;
  onSearch: () => void;
  onHelp: () => void;
  onLanguage: () => void;
  onAccess: () => void;
  language: string;
  screen: string;
  onLogoDown: () => void;
  onLogoUp: () => void;
  volume: number;
  onVolumeChange: (value: number) => void;
};

export function Header({
  onHome,
  onBack,
  onSearch,
  onHelp,
  onLanguage,
  onAccess,
  language,
  screen,
  onLogoDown,
  onLogoUp,
  volume,
  onVolumeChange,
}: HeaderProps) {
  const playButtonUrl = typeof playButtonPlain === "string" ? playButtonPlain : playButtonPlain.src;
  const plainButtonMaskStyle = {
    maskImage: `url("${playButtonUrl}")`,
    WebkitMaskImage: `url("${playButtonUrl}")`,
  };

  return (
    <header className={`topbar ${screen === "attract" ? "welcome-header" : ""}`}>
      <div className="topbar-left">
        <button
          type="button"
          className="nav-button relative grid shrink-0 place-items-center border-0 bg-transparent p-0 text-white transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
          onClick={onBack}
          aria-label="Back"
          title="Back"
          style={{ backgroundColor: "transparent" }}
        >
          <span
            className="absolute inset-0 bg-[#2B2221] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
            style={plainButtonMaskStyle}
            aria-hidden="true"
          />
          <span className="relative">
            <Icon name="back" size={28} />
          </span>
        </button>

        <button
          type="button"
          className="nav-button relative grid shrink-0 place-items-center border-0 bg-transparent p-0 text-white transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
          onClick={onHome}
          aria-label="Home"
          title="Home"
          style={{ backgroundColor: "transparent" }}
        >
          <span
            className="absolute inset-0 bg-[#2B2221] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
            style={plainButtonMaskStyle}
            aria-hidden="true"
          />
          <span className="relative">
            <Icon name="home" size={28} />
          </span>
        </button>

        <button
          className="brand"
          onPointerDown={onLogoDown}
          onPointerUp={onLogoUp}
          onPointerLeave={onLogoUp}
          aria-label="Integrated Music Platform home"
        >
          <img
            className="brand-logo"
            src={
              screen === "attract"
                ? "/imp-logo-suite/imp-logo-primary.svg"
                : "/imp-logo-suite/imp-logo-primary-reverse.svg"
            }
            alt="Integrated Music Platform"
          />
        </button>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="nav-button relative flex shrink-0 items-center justify-center border-0 bg-transparent p-0 text-[#421600] transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
          onClick={onSearch}
          aria-label="Search"
          title="Search"
        >
          <span
            className="absolute inset-0 bg-[#EEAE42] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
            style={plainButtonMaskStyle}
            aria-hidden="true"
          />
          <span className="relative">
            <Icon name="search" size={28} />
          </span>
        </button>

        <IconTextButton
          icon={<Icon name="life-buoy" size={28} />}
          label="Quick Help"
          onClick={onHelp}
        />

        <IconTextButton
          icon={<Speech size={28} aria-hidden="true" />}
          label="Accessibility"
          onClick={onAccess}
        />

        <VolumeControl value={volume} onChange={onVolumeChange} />
      </div>
    </header>
  );
}


import React from "react";
import playButtonPlain from "../Buttons/PlayButtonPlain.svg";
import { AppButton, Icon, VolumeControl } from "../ui/Controls";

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
  const headerButtonClass =
    "flex items-center justify-center shrink-0 w-fit h-fit";
  const playButtonUrl =
    typeof playButtonPlain === "string" ? playButtonPlain : playButtonPlain.src;
  const searchButtonMaskStyle = {
    maskImage: `url("${playButtonUrl}")`,
    WebkitMaskImage: `url("${playButtonUrl}")`,
  };

  return (
    <header className={`topbar ${screen === "attract" ? "welcome-header" : ""}`}>
      <div className="topbar-left">
        <AppButton
          icon="back"
          onClick={onBack}
          className={`nav-button ${headerButtonClass}`}
          label="Back"
        />

        <AppButton
          icon="home"
          onClick={onHome}
          className={`nav-button ${headerButtonClass}`}
          label="Home"
        />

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
          className="nav-button relative flex shrink-0 items-center justify-center border-0 bg-transparent p-0 text-white transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
          onClick={onSearch}
          aria-label="Search"
          title="Search"
        >
          <span
            className="absolute inset-0 bg-[#1a5e37] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
            style={searchButtonMaskStyle}
            aria-hidden="true"
          />
          <span className="relative">
            <Icon name="search" size={28} />
          </span>
        </button>

        <AppButton
          icon="help"
          useImage
          className={`${headerButtonClass}`}
          onClick={onHelp}
          label="Help"
        />

        <AppButton
          icon="access"
          useImage
          className={`${headerButtonClass}`}
          onClick={onAccess}
          label="Accessibility"
        />

        <VolumeControl value={volume} onChange={onVolumeChange} />
      </div>
    </header>
  );
}

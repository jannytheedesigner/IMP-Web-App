
import React from "react";
import { AppButton, VolumeControl } from "../ui/Controls";

type HeaderProps = {
  onHome: () => void;
  onBack: () => void;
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

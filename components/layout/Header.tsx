import React from "react";
import { AppButton } from "../ui/Controls";
import type { Screen } from "../../src/appData";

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
}: any) {
  return (
    <header className={`topbar ${screen === "attract" ? "welcome-header" : ""}`}>
      <div className="topbar-left">
        <AppButton icon="back" onClick={onBack} className="icon-only nav-button" label="Back" />
        <AppButton icon="home" onClick={onHome} className="icon-only nav-button" label="Home" />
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
          className="header-art-button"
          onClick={onHelp}
          label="Help"
        />
        <AppButton
          icon="access"
          useImage
          className="header-art-button"
          onClick={onAccess}
          label="Accessibility"
        />
        <AppButton
          icon="globe"
          useImage
          className="header-art-button"
          onClick={onLanguage}
          label={`Language: ${language}`}
        />
        <AppButton
          icon="volume"
          useImage
          className="header-art-button"
          label="Volume"
        />
      </div>
    </header>
  );
}
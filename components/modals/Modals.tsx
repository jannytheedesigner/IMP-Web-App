import React, { useEffect, useState } from "react";
import { AppButton, Icon } from "../ui/Controls";
import { PatternArt } from "../ui/Content";

export function ModalShell({ title, eyebrow, onClose, children, wide = false }: any) {
  return (
    <div className="modal-backdrop">
      <div className={`modal-card ${wide ? "wide" : ""}`}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
          <AppButton icon="close" className="icon-only" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}

export function Help({ onClose }: any) {
  return (
    <ModalShell title="You’re ready to explore" eyebrow="Quick help" onClose={onClose} wide>
      <div className="help-steps">
        {[
          ["home", "Choose", "Tap a large tile to explore."],
          ["play", "Listen", "Tap play on any track or artist."],
          ["back", "Move around", "Home and Back are always here."],
        ].map((s, i) => (
          <div key={s[0]}>
            <span className="step-number">0{i + 1}</span>
            <span className="help-icon">
              <Icon name={s[0]} size={44} />
            </span>
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
          </div>
        ))}
      </div>
      <div className="modal-footer">
        <span>No swiping required. Every gesture has a button.</span>
        <AppButton kind="primary" onClick={onClose}>
          Let’s explore
        </AppButton>
      </div>
    </ModalShell>
  );
}

export function LanguageModal({ language, setLanguage, onClose }: any) {
  const langs = [
    ["English", "Welcome"],
    ["Français", "Bienvenue"],
    ["Chichewa", "Takulandirani"],
  ];
  return (
    <ModalShell title="Choose your language" eyebrow="Language · Chiyankhulo" onClose={onClose}>
      <div className="language-list">
        {langs.map((l) => (
          <button
            className={language === l[0] ? "selected" : ""}
            onClick={() => setLanguage(l[0])}
            key={l[0]}
          >
            <span>
              <b>{l[0]}</b>
              <small>{l[1]}</small>
            </span>
            {language === l[0] && <span className="check">✓</span>}
          </button>
        ))}
      </div>
      <p className="modal-note">You can change this at any time.</p>
    </ModalShell>
  );
}

export function Toggle({ on, setOn, label, desc }: any) {
  return (
    <button className="toggle-row" onClick={() => setOn(!on)}>
      <span>
        <b>{label}</b>
        <small>{desc}</small>
      </span>
      <span className={`toggle ${on ? "on" : ""}`}>
        <i />
      </span>
    </button>
  );
}

export function Accessibility({
  largeText,
  setLargeText,
  lower,
  setLower,
  contrast,
  setContrast,
  sounds,
  setSounds,
  onClose,
}: any) {
  return (
    <ModalShell title="Make this comfortable" eyebrow="Accessibility" onClose={onClose}>
      <div className="toggle-list">
        <Toggle
          on={largeText}
          setOn={setLargeText}
          label="Larger text"
          desc="Increase all important reading text"
        />
        <Toggle
          on={lower}
          setOn={setLower}
          label="Lower controls"
          desc="Bring player controls within easy reach"
        />
        <Toggle
          on={contrast}
          setOn={setContrast}
          label="High contrast"
          desc="Use brighter text and stronger edges"
        />
        <Toggle
          on={sounds}
          setOn={setSounds}
          label="Touch sounds"
          desc="Gentle audio confirmation for each tap"
        />
      </div>
      <div className="modal-footer">
        <span>Changes apply straight away.</span>
        <AppButton kind="primary" onClick={onClose}>
          Done
        </AppButton>
      </div>
    </ModalShell>
  );
}

export function Queue({ items, onClose, onPlay }: any) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="queue-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">Up next</span>
            <h2>Your queue</h2>
          </div>
          <AppButton icon="close" className="icon-only" onClick={onClose} />
        </div>
        <div className="queue-count">{items.length} tracks · about 9 minutes</div>
        {items.map((t: any, i: number) => (
          <button className="queue-item" onClick={() => onPlay(i)} key={`${t.title}${i}`}>
            <span className="drag">≡</span>
            <PatternArt color={t.color} compact />
            <span>
              <b>{t.title}</b>
              <small>{t.artist}</small>
            </span>
            <Icon name="play" />
          </button>
        ))}
        <div className="queue-tip">Drag to reorder, or tap a track to play it now.</div>
      </aside>
    </div>
  );
}

export function Pin({ pin, setPin, onClose, onSuccess }: any) {
  const press = (n: string) => {
    const next = (pin + n).slice(0, 4);
    setPin(next);
    if (next === "2580") setTimeout(onSuccess, 250);
  };
  return (
    <ModalShell title="Staff access" eyebrow="Administration" onClose={onClose}>
      <p className="pin-help">Enter the 4-digit staff PIN</p>
      <div className="pin-dots">
        {[0, 1, 2, 3].map((i) => (
          <i className={pin.length > i ? "filled" : ""} key={i} />
        ))}
      </div>
      <div className="pin-pad">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "⌫"].map((n) => (
          <button
            onClick={() =>
              n === "Clear"
                ? setPin("")
                : n === "⌫"
                  ? setPin((pin as string).slice(0, -1))
                  : press(n)
            }
            key={n}
          >
            {n}
          </button>
        ))}
      </div>
      <small className="prototype-hint">Prototype PIN: 2580</small>
    </ModalShell>
  );
}

export function Idle({ onStay, onReset }: any) {
  const [count, setCount] = useState(15);
  useEffect(() => {
    const id = setInterval(
      () =>
        setCount((c) => {
          if (c <= 1) {
            clearInterval(id);
            onReset();
            return 0;
          }
          return c - 1;
        }),
      1000,
    );
    return () => clearInterval(id);
  }, [onReset]);
  return (
    <ModalShell title="Still listening?" eyebrow="Are you still there?" onClose={onStay}>
      <div className="idle-content">
        <div className="countdown">
          <span>{count}</span>
          <i style={{ "--count": count } as React.CSSProperties} />
        </div>
        <p>We’ll return to the welcome screen when the timer ends.</p>
        <AppButton kind="primary" onClick={onStay}>
          Yes, keep exploring
        </AppButton>
        <AppButton onClick={onReset}>End my session</AppButton>
      </div>
    </ModalShell>
  );
}
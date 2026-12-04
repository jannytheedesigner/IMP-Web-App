import React from "react";
import { WELCOME } from "../../src/appData";
import { Icon } from "../ui/Controls";

export function Attract({ onStart }: { onStart: () => void }) {
  return (
    <div
      className="attract"
      role="button"
      tabIndex={0}
      onClick={onStart}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onStart();
      }}
    >
      <img src={WELCOME} alt="" />
      <div className="attract-copy">
        <div className="eyebrow light">A culture that shapes the world</div>
        <h1>
          <span>Welcome to</span>
          <span>
            Malawian
            <em>Music<br />Culture</em>
          </span>
        </h1>
        <div className="welcome-actions">
          <button
            className="welcome-start"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onStart();
            }}
          >
            Tap to Start <span aria-hidden="true">▶</span>
          </button>
          <button
            className="welcome-history"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onStart();
            }}
          >
            Music History
          </button>
        </div>
      </div>
    </div>
  );
}
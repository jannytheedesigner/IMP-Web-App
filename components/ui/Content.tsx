import React from "react";

export function Page({
  title,
  eyebrow,
  aside,
  children,
  className = "",
}: {
  title: string;
  eyebrow: string;
  aside?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`page ${className}`.trim()}>
      <div className="page-title">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
        {aside && <div className="page-aside">{aside}</div>}
      </div>
      {children}
    </div>
  );
}

export function PatternArt({ color, compact = false }: { color: string; compact?: boolean }) {
  return (
    <div
      className={`pattern-art ${compact ? "compact" : ""}`}
      style={{ "--art": color } as React.CSSProperties}
      aria-hidden="true"
    />
  );
}
import React from "react";
import { formatTime, tracks } from "../../src/appData";
import { Icon, AppButton } from "../ui/Controls";
import { PatternArt } from "../ui/Content";

export function NowPlaying({
  track,
  playing,
  setPlaying,
  progress,
  onSeek,
  onNext,
  onPrev,
  onQueue,
  onAdd,
  onGenre,
  onPlayTrack,
}: any) {
  return (
    <div className="now-page">
      <div className="now-main">
        <div className="story-related">
          <button className="story-card" onClick={onGenre}>
            <div>
              <span className="eyebrow">The story behind the sound</span>
              <h3>Where lake water meets the evening drum</h3>
              <p>
                This song borrows its gentle rhythm from fishermen returning to shore. Tap to explore{" "}
                {track.genre}.
              </p>
            </div>
            <span className="round-arrow">→</span>
          </button>
          <div className="related">
            <div className="section-heading">
              <h3>Continue listening</h3>
              <span>Related tracks</span>
            </div>
            <div>
              {tracks.slice(1, 7).map((t, i) => (
                <button onClick={() => onPlayTrack(i + 1)} key={t.title}>
                  <img className="related-cover" src={t.coverArt} alt="" />
                  <span>
                    <b>{t.title}</b>
                    <small>{t.artist}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="now-player">
          <div className="now-art">
            <PatternArt color="#eeae42" />
          </div>
          <div className="now-controls">
            <span className="eyebrow">
              Now playing · <i>High quality offline audio</i>
            </span>
            <h1>{track.title}</h1>
            <p>
              {track.artist} <span>·</span> {track.genre}
            </p>
            <div className="seek-wrap">
              <input
                aria-label="Track position"
                type="range"
                min="0"
                max={track.duration}
                value={progress}
                onChange={(e) => onSeek(+e.target.value)}
              />
              <div>
                <span>{formatTime(progress)}</span>
                <span>−{formatTime(Math.max(0, track.duration - progress))}</span>
              </div>
            </div>
            <div className="transport">
              <AppButton icon="spark" className="icon-only quiet" />
              <AppButton icon="previous" className="transport-side" onClick={onPrev} />
              <AppButton
                icon={playing ? "pause" : "play"}
                className="play-main"
                kind="primary"
                onClick={() => setPlaying(!playing)}
              />
              <AppButton icon="next" className="transport-side" onClick={onNext} />
              <AppButton icon="queue" className="icon-only quiet" onClick={onQueue} />
            </div>
            <div className="now-actions">
              <AppButton icon="plus" onClick={onAdd}>
                Add to queue
              </AppButton>
              <AppButton icon="queue" onClick={onQueue}>
                View queue
              </AppButton>
            </div>
          </div>
        </div>
      </div>
      <div className="now-footer-art" aria-hidden="true" />
    </div>
  );
}

export function MiniPlayer({ track, playing, onToggle, onOpen, lower }: any) {
  return (
    <div className={`mini-player ${lower ? "is-lower" : ""}`}>
      <button className="mini-info" onClick={onOpen}>
        <PatternArt color={track.color} compact />
        <span>
          <small>Now playing</small>
          <b>{track.title}</b>
          <em>{track.artist}</em>
        </span>
      </button>
      <div className="mini-wave">
        {[1, 2, 3, 4].map((n) => (
          <i key={n} />
        ))}
      </div>
      <div className="mini-controls">
        <button
          className="mini-play"
          onClick={onToggle}
          aria-label={playing ? "Pause playback" : "Play playback"}
        >
          {playing ? (
            <Icon name="pause" size={32} />
          ) : (
            <img src="/buttons/PlayButton-1.svg" alt="" aria-hidden="true" />
          )}
        </button>
        <button className="mini-open" onClick={onOpen} aria-label="Open player">
          <img src="/buttons/OpenPlayerButton.svg" alt="" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
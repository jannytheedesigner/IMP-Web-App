import welcomingBackground from "./welcoming-bg.jpg";
import tapToStartButton from "../Buttons/TapToStartButton.svg";
import musicCultureButton from "../Buttons/MusicCultureButton.svg";

const tapToStartButtonUrl =
  typeof tapToStartButton === "string" ? tapToStartButton : tapToStartButton.src;
const musicCultureButtonUrl =
  typeof musicCultureButton === "string" ? musicCultureButton : musicCultureButton.src;

export function Attract({ onStart, onCulture }: { onStart: () => void; onCulture: () => void }) {
  return (
    <section
      className="relative block h-full w-full overflow-hidden bg-[#10221b] p-0 text-left"
      aria-labelledby="welcome-title"
    >
      <img
        className="absolute inset-0 z-0 size-full object-cover object-center"
        src={welcomingBackground.src}
        alt=""
      />
      <div className="absolute inset-0 z-[1] bg-[rgba(0,0,0,0.28)]" aria-hidden="true" />
      <div className="absolute left-1/2 top-8 z-[2] flex h-[100px] w-fit scale-120 -translate-x-1/2 items-center justify-center rounded-[28px] bg-white px-[42px] pt-[18px] pb-[14px] shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
        <img
          className="block max-h-[50px] w-full object-contain"
          src="/imp-logo-suite/imp-logo-primary.svg"
          alt="Integrated Music Platform"
        />
      </div>
      <div className="absolute left-1/2 top-[29%] z-[2] flex w-full -translate-x-1/2 flex-col items-center px-6 text-center">
        <p className="text-[15px] font-extrabold uppercase tracking-[0.2em] text-white">
          A culture that shapes the world
        </p>
        <h1
          id="welcome-title"
          className="m-[16px_0_42px] flex flex-col items-center font-[family-name:var(--font-body)] text-[clamp(54px,4cqw,76px)] font-black leading-none tracking-[0.015em] text-white uppercase"
        >
          <span className="block">Welcome to</span>
          <span className="flex items-center gap-[18px]">
            Malawian
            <em className="grid py-4 px-6 place-items-center rounded-[42px] bg-[#EEAE42] font-[family-name:var(--font-body)] text-[23px] font-extrabold not-italic tracking-[0.08em] text-[#2B2221] leading-[100%]">
              Music
            </em>
          </span>
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            className="relative h-[72px] w-[250px] cursor-pointer border-0 bg-transparent p-0 text-[20px] font-extrabold text-white transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
            type="button"
            onClick={onStart}
          >
            <img
              className="absolute inset-0 h-full w-full"
              src={tapToStartButtonUrl}
              alt=""
              aria-hidden="true"
            />
            <span className="absolute inset-y-0 left-0 flex w-[76%] items-center justify-center px-2">
              Tap to Start
            </span>
          </button>
          <button
            className="relative h-[72px] w-[250px] cursor-pointer border-0 bg-transparent p-0 text-[20px] font-extrabold text-white transition-[filter,transform] duration-[160ms] ease-[ease] hover:-translate-y-0.5 hover:brightness-[1.08] active:translate-y-0"
            type="button"
            onClick={onCulture}
          >
            <img
              className="absolute inset-0 h-full w-full"
              src={musicCultureButtonUrl}
              alt=""
              aria-hidden="true"
            />
            <span className="absolute inset-y-0 left-0 flex w-[76%] items-center justify-center px-2">
              Music Culture
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

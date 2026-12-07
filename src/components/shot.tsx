import { asset, image } from "@/content";
import { LoopVideo } from "./loop-video";
import type { Frame } from "@/content/types";

type Props = {
  src: string;
  alt: string;
  frame: Frame;
  /** Load straight away (first screen of a page). */
  eager?: boolean;
  className?: string;
  /** Key of a screen recording under public/work: plays in place of the picture, which becomes its poster. */
  video?: string;
  /** Full https address of the public page this screen shows. Adds a link to it. */
  live?: string;
};

/**
 * A screenshot in a device frame. Screens taller than the frame scroll inside
 * it, so a full page can be read without leaving the story.
 */
export function Shot({ src, alt, frame, eager, className = "", video, live }: Props) {
  const img = image(src);
  // A recording never scrolls inside its frame: it is one screen tall.
  const ratio = video ? 0 : img.height / img.width;
  const picture = video ? (
    <LoopVideo src={asset(`/work/${video}.mp4`)} poster={img.src} width={img.width} height={img.height} label={alt} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="block h-auto w-full"
    />
  );

  if (frame === "phone") {
    const scrolls = ratio > 2.3;
    return (
      <div className={`mx-auto w-full max-w-[272px] ${className}`}>
        <div className="rounded-[2.2rem] border-[7px] border-night bg-night shadow-[0_18px_40px_-18px_rgba(11,18,32,0.55)]">
          <div
            className={`overflow-hidden rounded-[1.7rem] bg-white ${scrolls ? "frame-scroll aspect-[390/800]" : ""}`}
            tabIndex={scrolls ? 0 : undefined}
            role={scrolls ? "region" : undefined}
            aria-label={scrolls ? `${alt} (scrolls)` : undefined}
          >
            {picture}
          </div>
        </div>
        {scrolls ? <ScrollHint live={live} /> : live && <LiveLink live={live} className="mt-2 block text-center" />}
      </div>
    );
  }

  if (frame === "browser") {
    const scrolls = ratio > 0.8;
    return (
      <div className={className}>
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_22px_48px_-26px_rgba(11,18,32,0.45)]">
          <div className="@container flex items-center gap-3 border-b border-line bg-surface px-3.5 py-2.5">
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#c9d3e3]" />
              <span className="size-2.5 rounded-full bg-[#c9d3e3]" />
              <span className="size-2.5 rounded-full bg-[#c9d3e3]" />
            </span>
            {live && <LiveLink live={live} bar />}
          </div>
          <div
            className={scrolls ? "frame-scroll aspect-[16/10]" : ""}
            tabIndex={scrolls ? 0 : undefined}
            role={scrolls ? "region" : undefined}
            aria-label={scrolls ? `${alt} (scrolls)` : undefined}
          >
            {picture}
          </div>
        </div>
        {scrolls && <ScrollHint />}
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-xl border border-line bg-white">{picture}</div>
      {live && <LiveLink live={live} className="mt-2 block text-center" />}
    </div>
  );
}

const linkClass =
  "text-[15px] font-medium text-primary-ink underline decoration-primary-ink/40 underline-offset-4 hover:decoration-primary-ink";

/** Address without the protocol, as shown in a browser bar. */
function shortAddress(live: string) {
  return live.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Link to the real page. In the browser bar it reads as the address; elsewhere as a sentence. */
function LiveLink({ live, bar, className = "", text }: { live: string; bar?: boolean; className?: string; text?: string }) {
  const address = shortAddress(live);
  const name = `Open the live page: ${address} (new tab)`;
  if (bar) {
    return (
      <a
        href={live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className={`${linkClass} block min-w-0 flex-1 truncate no-underline hover:underline`}
      >
        <span className="hidden @min-[300px]:inline">{address} </span>
        <span className="@min-[300px]:hidden">Open </span>
        <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <a href={live} target="_blank" rel="noopener noreferrer" aria-label={name} className={`${linkClass} ${className}`}>
      {text ?? "Open the live page"} <span aria-hidden="true">↗</span>
    </a>
  );
}

function ScrollHint({ live }: { live?: string }) {
  return (
    <p className="mt-2 text-center text-[15px] font-medium text-muted">
      <span aria-hidden="true">↕ </span>
      {live ? (
        <>
          Scroll inside the frame, or{" "}
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the live page: ${shortAddress(live)} (new tab)`}
            className={linkClass}
          >
            open the live page <span aria-hidden="true">↗</span>
          </a>
        </>
      ) : (
        "Scroll inside the frame"
      )}
    </p>
  );
}

import { useEffect, useRef, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldPreferStaticMedia(): boolean {
  if (typeof window === "undefined") return false;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const navWithConnection = navigator as Navigator & {
    connection?: NetworkInformationLike;
  };
  const conn = navWithConnection.connection;
  const lowBandwidth =
    Boolean(conn?.saveData) ||
    conn?.effectiveType === "slow-2g" ||
    conn?.effectiveType === "2g";

  return prefersReducedMotion || lowBandwidth;
}

interface HeroMediaFrameProps {
  videoUrl: string;
  posterUrl: string;
  posterAlt: string;
  caption: string;
}

export function HeroMediaFrame({
  videoUrl,
  posterUrl,
  posterAlt,
  caption,
}: HeroMediaFrameProps) {
  const [preferStatic, setPreferStatic] = useState<boolean>(() =>
    shouldPreferStaticMedia()
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!preferStatic && !videoFailed && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Browser autoplay blocked; poster attribute remains visible cleanly
      });
    }
  }, [preferStatic, videoFailed]);

  const showVideo = !preferStatic && !videoFailed;

  return (
    <figure className="overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)]">
      <div className="relative aspect-[16/10] w-full bg-[var(--color-linen)]">
        {showVideo ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            aria-label={posterAlt}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={posterUrl}
            alt={posterAlt}
            className="h-full w-full object-cover"
          />
        )}

        {!videoFailed && (
          <button
            type="button"
            onClick={() => setPreferStatic((prev) => !prev)}
            className="absolute right-3 bottom-3 inline-flex min-h-[38px] cursor-pointer items-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-1.5 text-[11px] font-medium tracking-[0.03em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            {showVideo ? "Pause Motion / Static View" : "Play Craft Motion"}
          </button>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2.5 text-[11px] text-[var(--color-muted)]">
        <span>{caption}</span>
        <span className="hidden uppercase tracking-[0.1em] sm:inline">
          {showVideo ? "Ambient Motion" : "Static Frame"}
        </span>
      </figcaption>
    </figure>
  );
}

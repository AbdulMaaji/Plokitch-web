import { useCallback, useEffect, useRef, useState } from "react";
import { HERO } from "@/components/landing/plokitchHomeSpec";

/** Visible glide duration between neighbouring coverflow slots */
const TRANSITION_MS = 2500;
/** Pause after a move settles before the next advance */
const HOLD_MS = 900;
/** Edge cards fade into/from staging so they never cross the centre */
const STAGE_OUT_MS = 1100;

function coverflowOffset(index: number, center: number, len: number): number {
  let offset = index - center;
  const half = Math.floor(len / 2);
  if (offset > half) offset -= len;
  if (offset < -half) offset += len;
  return offset;
}

/** Decorative 3D coverflow — one-step advances with staged wrap for edge cards. */
export default function HeroCoverflow() {
  const images = HERO.images;
  const len = images.length;
  const initialCenter = Math.floor(len / 2);

  const [offsets, setOffsets] = useState(() =>
    images.map((_, i) => coverflowOffset(i, initialCenter, len)),
  );
  const [instant, setInstant] = useState<Record<number, boolean>>({});
  const [reduceMotion, setReduceMotion] = useState(false);

  const centerRef = useRef(initialCenter);
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const reduceMotionRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduceMotionRef.current = media.matches;
      setReduceMotion(media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const advance = useCallback(() => {
    if (busyRef.current || len < 2) return;
    busyRef.current = true;

    const prevCenter = centerRef.current;
    const nextCenter = (prevCenter + 1) % len;
    centerRef.current = nextCenter;

    const prevOffsets = images.map((_, i) => coverflowOffset(i, prevCenter, len));
    const nextOffsets = images.map((_, i) => coverflowOffset(i, nextCenter, len));

    const wrapAt: number[] = [];
    const staged = prevOffsets.map((old, i) => {
      const neu = nextOffsets[i];
      if (Math.abs(neu - old) > 2) {
        wrapAt.push(i);
        return old > 0 ? 4 : -4;
      }
      return neu;
    });

    if (wrapAt.length === 0 || reduceMotionRef.current) {
      setOffsets(nextOffsets);
      later(() => {
        busyRef.current = false;
      }, reduceMotionRef.current ? 40 : TRANSITION_MS + 40);
      return;
    }

    // 1) Neighbours glide; wrap cards stage further off-screen / fade out
    setOffsets(staged);

    // 2) Snap wrap cards to the opposite staging slot (no visible leap across centre)
    later(() => {
      setInstant((map) => {
        const next = { ...map };
        wrapAt.forEach((i) => {
          next[i] = true;
        });
        return next;
      });

      setOffsets((current) =>
        current.map((o, i) => {
          if (!wrapAt.includes(i)) return o;
          return o > 0 ? -4 : 4;
        }),
      );

      // 3) Ease wrap cards from opposite edge into their final slot
      later(() => {
        setInstant((map) => {
          const next = { ...map };
          wrapAt.forEach((i) => {
            delete next[i];
          });
          return next;
        });
        setOffsets(nextOffsets);
        later(() => {
          busyRef.current = false;
        }, TRANSITION_MS - STAGE_OUT_MS + 80);
      }, 48);
    }, STAGE_OUT_MS);
  }, [images, later, len]);

  useEffect(() => {
    if (reduceMotion || len < 2) return;
    const id = window.setInterval(advance, TRANSITION_MS + HOLD_MS);
    return () => {
      window.clearInterval(id);
      clearTimers();
      busyRef.current = false;
    };
  }, [advance, clearTimers, len, reduceMotion]);

  return (
    <div className="pk-hero-coverflow" aria-hidden="true">
      <div className="pk-hero-coverflow-track">
        {images.map((src, index) => {
          const offset = offsets[index] ?? 0;
          const isInstant = Boolean(instant[index]);
          return (
            <div
              key={`${src}-${index}`}
              className={`pk-hero-coverflow-card pk-hero-cover-o${offset}${
                isInstant ? " pk-hero-cover-instant" : ""
              }`}
              data-offset={offset}
              style={
                reduceMotion || isInstant
                  ? undefined
                  : {
                      transition: [
                        `transform ${TRANSITION_MS}ms cubic-bezier(0.45, 0.05, 0.25, 1)`,
                        `opacity ${Math.round(TRANSITION_MS * 0.75)}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                        `filter ${TRANSITION_MS}ms ease`,
                        `box-shadow ${TRANSITION_MS}ms ease`,
                      ].join(", "),
                    }
              }
            >
              <img
                src={src}
                alt=""
                loading={index < 5 ? "eager" : "lazy"}
                draggable={false}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

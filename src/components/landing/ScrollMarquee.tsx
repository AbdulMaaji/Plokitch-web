import { MARQUEE_ITEMS } from "@/components/landing/constants";

type ScrollMarqueeProps = {
  items?: readonly string[];
};

export function ScrollMarquee({ items = MARQUEE_ITEMS }: ScrollMarqueeProps) {
  const track = [...items, ...items];

  return (
    <section className="landing-scroll-band" aria-hidden="true">
      <div className="landing-marquee-track">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="landing-marquee-item">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export default ScrollMarquee;

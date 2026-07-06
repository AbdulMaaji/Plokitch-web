import { FOODS_SECTION } from "@/components/landing/homePageSpec";

/** Loafly Foods band — wave top + horizontal image ticker + wave bottom */
export function FoodsTicker() {
  const track = [...FOODS_SECTION.tickerImages, ...FOODS_SECTION.tickerImages];

  return (
    <section className="landing-foods-section" style={{ backgroundColor: FOODS_SECTION.background }}>
      <div className="landing-foods-wave landing-foods-wave-top" aria-hidden="true">
        <div className="landing-foods-wave-track">
          <img src={FOODS_SECTION.waveTop} alt="" />
          <img src={FOODS_SECTION.waveTop} alt="" />
        </div>
      </div>

      <div className="landing-foods-ticker" aria-hidden="true">
        <div className="landing-foods-ticker-track">
          {track.map((src, i) => (
            <img key={`${src}-${i}`} src={src} alt="" className="landing-foods-ticker-img" loading="lazy" />
          ))}
        </div>
      </div>

      <div className="landing-foods-wave landing-foods-wave-bottom" aria-hidden="true">
        <div className="landing-foods-wave-track landing-foods-wave-track-reverse">
          <img src={FOODS_SECTION.waveBottom} alt="" />
          <img src={FOODS_SECTION.waveBottom} alt="" />
        </div>
      </div>
    </section>
  );
}

export default FoodsTicker;

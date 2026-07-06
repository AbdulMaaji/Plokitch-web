import { FOODS_SECTION } from "@/components/landing/homePageSpec";

/** Masonry-style image grid on peach band — matches template Foods section */
export function FoodsGrid() {
  const items = FOODS_SECTION.gridImages;

  return (
    <section className="landing-foods-section" aria-label="Food gallery">
      <div className="landing-foods-wave-top-edge" aria-hidden="true">
        <img src={FOODS_SECTION.waveTop} alt="" />
      </div>

      <div className="landing-foods-grid-wrap">
        <div className="landing-foods-grid">
          {items.map((item) => (
            <div key={item.src} className={`landing-foods-grid-item ${item.span}`}>
              <img src={item.src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="landing-foods-wave-bottom-edge" aria-hidden="true">
        <img src={FOODS_SECTION.waveBottom} alt="" />
      </div>
    </section>
  );
}

export default FoodsGrid;

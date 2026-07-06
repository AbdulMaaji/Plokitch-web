import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type LandingCarouselProps = {
  children: ReactNode;
  slideCount: number;
  className?: string;
  /** Use on dark navy sections — inverts control colours */
  dark?: boolean;
  title?: ReactNode;
};

export function LandingCarousel({
  children,
  slideCount,
  className = "",
  dark = false,
  title,
}: LandingCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
  });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const btnCls = dark
    ? "w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:opacity-70 transition-opacity duration-[400ms] ease-out"
    : "w-10 h-10 rounded-full border border-[#0D1B2A]/15 flex items-center justify-center text-[#0D1B2A] hover:opacity-70 transition-opacity duration-[400ms] ease-out";

  return (
    <div className={`relative ${className}`}>
      {title && <div className="landing-carousel-title">{title}</div>}

      <div className="landing-carousel-main">
        <div className="overflow-hidden h-full" ref={emblaRef}>
          <div className="flex h-full touch-pan-y -ml-4">{children}</div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button type="button" onClick={scrollPrev} aria-label="Previous slide" className={btnCls}>
          <ChevronLeft size={20} strokeWidth={2} />
        </button>

        <div className={`flex items-center gap-2 ${dark ? "landing-section-dark" : ""}`}>
          {Array.from({ length: slideCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`landing-dot ${selected === i ? "landing-dot-active" : ""}`}
            />
          ))}
        </div>

        <button type="button" onClick={scrollNext} aria-label="Next slide" className={btnCls}>
          <ChevronRight size={20} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

type LandingCarouselSlideProps = {
  children: ReactNode;
  className?: string;
};

export function LandingCarouselSlide({
  children,
  className = "pl-4 min-w-0 shrink-0 grow-0 basis-full md:basis-1/2",
}: LandingCarouselSlideProps) {
  return <div className={className}>{children}</div>;
}

export default LandingCarousel;

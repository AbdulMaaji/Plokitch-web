import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type TestimonialCarouselProps = {
  children: ReactNode;
  slideCount: number;
};

/** Single full-width testimonial carousel with arrows on card edges */
export function TestimonialCarousel({ children, slideCount }: TestimonialCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true });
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
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="landing-testimonial-carousel">
      <button
        type="button"
        className="landing-testimonial-carousel-btn landing-testimonial-carousel-btn-prev"
        onClick={scrollPrev}
        aria-label="Previous testimonial"
      >
        <ChevronLeft size={18} strokeWidth={2.5} />
      </button>

      <div className="landing-testimonial-carousel-viewport" ref={emblaRef}>
        <div className="landing-testimonial-carousel-track">{children}</div>
      </div>

      <button
        type="button"
        className="landing-testimonial-carousel-btn landing-testimonial-carousel-btn-next"
        onClick={scrollNext}
        aria-label="Next testimonial"
      >
        <ChevronRight size={18} strokeWidth={2.5} />
      </button>

      <div className="landing-testimonial-dots" aria-hidden="true">
        {Array.from({ length: slideCount }).map((_, i) => (
          <span key={i} className={`landing-dot ${selected === i ? "landing-dot-active" : ""}`} />
        ))}
      </div>
    </div>
  );
}

type TestimonialSlideProps = {
  children: ReactNode;
};

export function TestimonialSlide({ children }: TestimonialSlideProps) {
  return <div className="landing-testimonial-carousel-slide">{children}</div>;
}

export default TestimonialCarousel;

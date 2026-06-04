import img1 from "@/assets/images/DSC_1460.webp";
import img2 from "@/assets/images/DSC_1462.webp";
import img3 from "@/assets/images/DSC_1466.webp";
import img4 from "@/assets/images/DSC_1469.webp";
import img5 from "@/assets/images/DSC_1470.webp";
import img6 from "@/assets/images/DSC_1478.webp";
import img7 from "@/assets/images/DSC_1482.webp";

const defaultGalleryItems = [
  { img: img1, title: "Milky Donuts" },
  { img: img2, title: "Shawarma Rolls" },
  { img: img3, title: "Shawarma" },
  { img: img4, title: "Meat Pie" },
  { img: img5, title: "Meat Pie" },
  { img: img6, title: "Snacks" },
  { img: img7, title: "Snacks" }
];

const FoodGallerySection = () => {
  // Repeat items for infinite marquee loop
  const marqueeItems = [...defaultGalleryItems, ...defaultGalleryItems];

  return (
    <section className="py-16 md:py-24 overflow-hidden border-t border-gold/10 bg-dark-deep/40 relative">
      <div className="container mx-auto px-6 mb-10 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <h2 className="text-3xl md:text-4xl font-heading text-white">
            Fresh from <span className="italic text-gold">Our Chefs</span>
          </h2>
        </div>
        <p className="text-muted-foreground font-body max-w-xl mx-auto text-sm md:text-base mb-6">
          A glimpse into the stunning meals prepared daily by Gombe's finest home kitchens.
        </p>


      </div>

      <div className="relative flex overflow-x-hidden group py-4">
        {/* First marquee track */}
        <div className="animate-marquee flex gap-4 whitespace-nowrap">
          {marqueeItems.map((item, i) => (
            <div
              key={i}
              className="relative w-48 h-48 md:w-80 md:h-80 rounded-2xl overflow-hidden shrink-0 group-hover:pause shadow-lg border border-gold/10"
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Premium dark gradient overlay, always visible on mobile/touch, looks superb */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-4">
                <span className="text-gold font-body font-bold text-xs md:text-base tracking-wide drop-shadow-md whitespace-normal">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Second duplicate marquee track for seamless looping */}
        <div className="animate-marquee flex gap-4 whitespace-nowrap absolute top-4 left-0">
          {marqueeItems.map((item, i) => (
            <div
              key={`dup-${i}`}
              className="relative w-48 h-48 md:w-80 md:h-80 rounded-2xl overflow-hidden shrink-0 group-hover:pause shadow-lg border border-gold/10"
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-4">
                <span className="text-gold font-body font-bold text-xs md:text-base tracking-wide drop-shadow-md whitespace-normal">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodGallerySection;

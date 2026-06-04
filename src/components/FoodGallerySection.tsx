import { useState } from "react";
import { Edit3, Check, X, Undo2 } from "lucide-react";
import img1 from "@/assets/images/DSC_1460.webp";
import img2 from "@/assets/images/DSC_1462.webp";
import img3 from "@/assets/images/DSC_1466.webp";
import img4 from "@/assets/images/DSC_1469.webp";
import img5 from "@/assets/images/DSC_1470.webp";
import img6 from "@/assets/images/DSC_1478.webp";
import img7 from "@/assets/images/DSC_1482.webp";

const defaultGalleryItems = [
  { img: img1, title: "Spicy Beef Suya" },
  { img: img2, title: "Gombe Masa & Soup" },
  { img: img3, title: "Smoky Jollof Rice" },
  { img: img4, title: "Tuwo Shinkafa & Taushe" },
  { img: img5, title: "Crispy Fried Fish" },
  { img: img6, title: "Fresh Fura da Nono" },
  { img: img7, title: "Masa & Miyan Taushe" }
];

const FoodGallerySection = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("homepage_gallery_titles");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return defaultGalleryItems.map((item, idx) => ({
          ...item,
          title: parsed[idx] || item.title
        }));
      } catch (e) {
        return defaultGalleryItems;
      }
    }
    return defaultGalleryItems;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editTitles, setEditTitles] = useState(() => items.map(item => item.title));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = items.map((item, idx) => ({
      ...item,
      title: editTitles[idx] || item.title
    }));
    setItems(updated);
    localStorage.setItem("homepage_gallery_titles", JSON.stringify(editTitles));
    setIsEditing(false);
  };

  const handleReset = () => {
    const originalTitles = defaultGalleryItems.map(item => item.title);
    setEditTitles(originalTitles);
    setItems(defaultGalleryItems);
    localStorage.removeItem("homepage_gallery_titles");
    setIsEditing(false);
  };

  // Repeat items for infinite marquee loop
  const marqueeItems = [...items, ...items];

  return (
    <section className="py-16 md:py-24 overflow-hidden border-t border-gold/10 bg-dark-deep/40 relative">
      <div className="container mx-auto px-6 mb-10 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <h2 className="text-3xl md:text-4xl font-heading text-white">
            Fresh from <span className="italic text-gold">Our Chefs</span>
          </h2>
          <button
            onClick={() => {
              setEditTitles(items.map(item => item.title));
              setIsEditing(!isEditing);
            }}
            title="Edit Dish Names"
            className="p-2 rounded-full bg-gold/10 hover:bg-gold/20 text-gold border border-gold/20 hover:border-gold/40 transition-all active:scale-95"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-muted-foreground font-body max-w-xl mx-auto text-sm md:text-base mb-6">
          A glimpse into the stunning meals prepared daily by Gombe's finest home kitchens.
        </p>

        {/* Elegant Inline Customization Panel */}
        {isEditing && (
          <div className="max-w-2xl mx-auto bg-dark-surface/90 border border-gold/20 rounded-[2rem] p-6 mb-8 text-left backdrop-blur-md shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between pb-3 border-b border-gold/10 mb-4">
              <h3 className="text-sm font-black text-gold uppercase tracking-wider">Customize Homepage Dish Names</h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1 text-[10px] font-black uppercase text-red-400 hover:text-red-300 border border-red-500/20 px-3 py-1.5 rounded-full hover:bg-red-500/5 transition-all"
                >
                  <Undo2 className="w-3 h-3" /> Reset Defaults
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-white/60 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-dark-deep/40 p-2 rounded-xl border border-white/5">
                    <img src={item.img} className="w-12 h-12 object-cover rounded-lg border border-gold/10" alt="" />
                    <div className="flex-1">
                      <span className="text-[9px] font-bold text-gold/60 uppercase tracking-widest block mb-1">Dish #{idx + 1}</span>
                      <input
                        type="text"
                        value={editTitles[idx] || ""}
                        onChange={(e) => {
                          const next = [...editTitles];
                          next[idx] = e.target.value;
                          setEditTitles(next);
                        }}
                        className="w-full bg-white/5 border border-gold/10 focus:border-gold rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                        placeholder="Enter dish name..."
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gold/10">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-xs font-black uppercase text-white/80 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gold hover:bg-gold-light text-background text-xs font-black uppercase tracking-wider shadow-lg shadow-gold/20 transition-all"
                >
                  <Check className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        )}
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

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRef } from "react";
import { 
  X, 
  Star, 
  Clock, 
  ChevronLeft, 
  Share2, 
  TrendingUp, 
  ShoppingCart, 
  ChevronRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { api, type Vendor } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { createPortal } from "react-dom";
import { slugify } from "@/lib/utils";

interface DishDetailOverlayProps {
  dish: any;
  onClose: () => void;
}

const DishDetailOverlay = ({ dish, onClose }: DishDetailOverlayProps) => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { data: session } = authClient.useSession();
  const [vendorDetails, setVendorDetails] = useState<Vendor | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [titleColor, setTitleColor] = useState<string>("var(--pk-dark)");
  const imgRef = useRef<HTMLImageElement | null>(null);

  if (!dish) return null;

  const images: string[] = Array.isArray(dish.imageUrls) && dish.imageUrls.length > 0
    ? dish.imageUrls
    : dish.imageUrl
    ? [dish.imageUrl]
    : dish.image
    ? [dish.image]
    : [];

  useEffect(() => {
    setImageIndex(0);
  }, [dish?.id]);

  useEffect(() => {
    let mounted = true;
    async function loadVendor() {
      try {
        const idOrSlug = dish.vendorId || dish.vendorSlug;
        if (!idOrSlug) return;
        const v = await api.getVendor(idOrSlug);
        if (!mounted) return;
        setVendorDetails(v);
      } catch (e) {
        // ignore
      }
    }
    loadVendor();
    return () => { mounted = false; };
  }, [dish?.vendorId, dish?.vendorSlug]);

  const imageSrc = images.length > 0 ? images[imageIndex] : "";

  useEffect(() => {
    setTitleColor("var(--pk-dark)");
    if (!imageSrc) return;
    let mounted = true;
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;
    img.onload = () => {
      try {
        const w = 40;
        const h = 40;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let tot = 0;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // luminance
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          tot += lum;
        }
        const avg = tot / (w * h);
        // choose brand colors: dark for bright images, cream for dark images
        const color = avg > 150 ? "var(--pk-dark)" : "var(--pk-cream)";
        if (mounted) setTitleColor(color);
      } catch (e) {
        // canvas may be tainted; fallback
        if (mounted) setTitleColor("var(--pk-dark)");
      }
    };
    img.onerror = () => {
      if (mounted) setTitleColor("var(--pk-dark)");
    };
    return () => { mounted = false; };
  }, [imageSrc]);

  const handleAddToCart = () => {
    addItem(dish);
    onClose();
    toast.success("Added to Basket", {
      description: `${dish.name} has been added.`
    });
  };

  return createPortal(
    <AnimatePresence>
      <motion.div 
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
      />
      <motion.div
        key="sheet"
        initial={{ opacity: 0, scale: 0.98, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 20 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 flex items-center justify-center z-[101] p-6"
      >
        <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl max-h-[90vh] bg-dark-surface border border-gold/20 rounded-2xl overflow-y-auto shadow-2xl">
          {/* Header Image */}
          <div className="relative h-[25rem] lg:h-[35rem] rounded-t-2xl overflow-hidden">
            <img src={imageSrc} alt={dish.name} className="w-full h-full object-cover" />

            <div className="absolute top-6 left-6 flex gap-3">
              <Button
                onClick={onClose}
                size="icon"
                className="h-10 w-10 rounded-full bg-dark-surface/50 border border-white/20 backdrop-blur-md text-gold hover:bg-gold hover:text-background transition-all"
              >
                <ChevronLeft size={20} />
              </Button>
            </div>

            <div className="absolute top-6 right-6 flex gap-3">
              <Button
                size="icon"
                className="h-10 w-10 rounded-full bg-dark-surface/50 border border-white/20 backdrop-blur-md text-gold hover:bg-gold hover:text-background transition-all"
                onClick={async () => {
                  const shareText = `Check out ${dish.name} on Plokitch.`;
                  const vendorPart = dish.vendorSlug || dish.vendorId || "";
                  const url = window.location.origin + `/kitchen/${vendorPart}/${slugify(dish.name)}`;
                  try {
                    if (navigator.share) {
                      await navigator.share({ title: dish.name, text: shareText, url });
                      toast.success("Shared");
                      return;
                    }
                    if (navigator.clipboard) {
                      await navigator.clipboard.writeText(`${shareText} ${url}`);
                      toast.success("Link copied to clipboard");
                      return;
                    }
                    const ta = document.createElement("textarea");
                    ta.value = `${shareText} ${url}`;
                    ta.style.position = "fixed";
                    ta.style.opacity = "0";
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand("copy");
                    document.body.removeChild(ta);
                    toast.success("Link copied to clipboard");
                  } catch (e) {
                    toast.error("Could not share link");
                  }
                }}
              >
                <Share2 size={18} />
              </Button>
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i - 1 + images.length) % images.length); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-gold text-background flex items-center justify-center shadow-lg"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i + 1) % images.length); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-gold text-background flex items-center justify-center shadow-lg"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            <div className="absolute bottom-8 left-8 right-8 text-left">
              <Badge className="mb-4 bg-gold text-background border-none px-3 py-1 font-black text-[10px] tracking-widest uppercase">{dish.tag}</Badge>
              <h2 className="text-4xl md:text-5xl font-heading font-black leading-tight" style={{ color: titleColor }}>{dish.name}</h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-12 space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-gold/10">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-gold/5 border border-gold/10 text-gold">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-gold uppercase tracking-widest font-heading">₦{Number(dish.price).toLocaleString()}</p>
                  <div className="flex items-center gap-1 text-gold/60 text-sm mt-1">
                    <Star size={14} className="fill-gold text-gold" />
                    <span className="font-bold text-gold">{dish.rating}</span>
                    <span className="mx-1 opacity-40">•</span>
                    <Clock size={14} className="text-gold/60" />
                    <span className="font-medium">{dish.prepTime}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  size="lg"
                  onClick={onClose}
                  className="h-14 px-8 bg-gold/10 text-gold font-black rounded-xl border border-gold/20"
                >
                  Cancel
                </Button>
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="h-14 px-10 bg-gold hover:bg-gold-light text-background font-black rounded-xl shadow-lg shadow-gold/20 flex gap-3"
                >
                  <ShoppingCart size={20} />
                  ADD TO BASKET
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-gold uppercase tracking-[0.2em]">The Experience</h3>
              <p className="text-gold/80 leading-relaxed font-body text-lg">{dish.description}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-gold uppercase tracking-[0.2em]">Core Ingredients</h3>
              <div className="flex flex-wrap gap-2 text-gold">
                {dish.ingredients.map((ing: string) => (
                  <div key={ing} className="bg-dark-deep border border-gold/10 rounded-full px-5 py-2 text-xs font-bold hover:border-gold transition-colors">
                    {ing}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-10 border-t border-gold/10">
              <h3 className="text-sm font-black text-gold uppercase tracking-[0.2em] mb-6">Meet the Kitchen</h3>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-24 h-24 rounded-[2rem] bg-dark-deep border border-gold/20 flex items-center justify-center shrink-0">
                  <img src={vendorDetails?.imageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${vendorDetails?.businessName || dish.vendorId}`} alt={vendorDetails?.businessName || dish.vendorId} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-2xl font-black text-gold">{vendorDetails?.businessName || dish.chef}</h4>
                  <p className="text-gold/60 leading-relaxed font-body">{vendorDetails?.description || vendorDetails?.story?.[0] || dish.chefBio}</p>
                  <p className="text-sm text-gold/70">{vendorDetails?.location?.city ? `${vendorDetails.location.city}${vendorDetails.location.state ? ', ' + vendorDetails.location.state : ''}` : ''}</p>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-gold text-xs font-black uppercase tracking-widest flex gap-2 items-center"
                    onClick={() => {
                      onClose();
                      navigate(`/kitchen/${vendorDetails?.slug || dish.vendorId}`);
                    }}
                  >
                    Visit the Kitchen <ChevronRight size={14} />
                  </Button>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Spacer */}
          <div className="h-6 lg:h-8" />
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default DishDetailOverlay;

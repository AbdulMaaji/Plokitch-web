import { Link } from "react-router-dom";
import { Check, Package, Star } from "lucide-react";
import { orderPrefill } from "@/lib/whatsapp";
import WhatsAppOrderButton from "./WhatsAppOrderButton";
import { PLOKITCH_WHATSAPP, ROUTES, type VendorProfile } from "./constants";

type VendorCardProps = {
  vendor: VendorProfile;
};

function getVendorBio(vendor: VendorProfile): string {
  if (vendor.story[0]) {
    return vendor.story[0];
  }
  return vendor.cuisine;
}

export default function VendorCard({ vendor }: VendorCardProps) {
  const profileUrl = ROUTES.vendorProfile(vendor.slug);
  const bio = getVendorBio(vendor);

  return (
    <article className="pk-dark-listing-card pk-vendor-listing-card">
      <Link to={profileUrl} className="pk-vendor-listing-card-main" aria-label={`View ${vendor.name}'s kitchen`}>
        <div className="pk-dark-listing-card-image-wrap">
          <img
            src={vendor.image}
            alt={vendor.name}
            className="pk-dark-listing-card-image"
            loading="lazy"
          />
        </div>
        <div className="pk-dark-listing-card-body">
          <div className="pk-vendor-listing-card-name-row">
            <h2 className="pk-dark-listing-card-title">{vendor.name}</h2>
            <span className="pk-vendor-listing-card-verified" aria-label="Verified kitchen">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
          </div>
          <p className="pk-dark-listing-card-excerpt line-clamp-1">{bio}</p>
          <div className="pk-vendor-listing-card-tags">
            {vendor.cuisineTypes.map((type) => (
              <span key={type} className="pk-vendor-listing-card-tag">
                {type}
              </span>
            ))}
          </div>
        </div>
      </Link>
      <div className="pk-dark-listing-card-footer">
        <div className="pk-vendor-listing-card-stats" aria-label="Kitchen stats">
          <span className="pk-vendor-listing-card-stat">
            <Package size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{vendor.ordersCompleted}</span>
          </span>
          <span className="pk-vendor-listing-card-stat">
            <Star size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{vendor.rating.toFixed(1)}</span>
          </span>
        </div>
        <div className="pk-vendor-listing-card-actions">
          <WhatsAppOrderButton
            phone={PLOKITCH_WHATSAPP}
            text={orderPrefill(vendor.name)}
            size="sm"
            label="Order on WhatsApp"
            comingSoon
          />
          <Link to={profileUrl} className="pk-dark-listing-card-cta">
            Explore kitchen +
          </Link>
        </div>
      </div>
    </article>
  );
}

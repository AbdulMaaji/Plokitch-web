import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import VendorCard from "@/components/landing/VendorCard";
import { VENDORS } from "@/components/landing/constants";

export default function Vendors() {
  return (
    <LandingShell title="Vendors">
      <PageHero
        className="pk-blog-page-hero"
        title="Kitchens & Vendors"
        description="Verified home chefs and local restaurants cooking on Plokitch in Gombe."
      />

      <section className="pk-blog-page" aria-label="Vendor listings">
        <div className="pk-page-wrap-full pk-page-stack">
          <div className="pk-dark-card-grid">
            {VENDORS.map((vendor, i) => (
              <Reveal key={vendor.slug} delay={i * 0.06}>
                <VendorCard vendor={vendor} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}

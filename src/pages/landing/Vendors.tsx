import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import VendorCard from "@/components/landing/VendorCard";
import { VENDORS } from "@/components/landing/constants";

const ORDER_STEPS = [
  { n: 1, title: "Explore", body: "Discover verified kitchens and find what you're craving." },
  { n: 2, title: "Order on WhatsApp", body: "Tap the button and your order message is pre-filled to Plokitch's WhatsApp." },
  { n: 3, title: "Chat, pay & pickup", body: "Plokitch confirms your order, you pay securely, and Plokitch alerts the kitchen for pickup or delivery." },
];

export default function Vendors() {
  return (
    <LandingShell title="Kitchens">
      <PageHero
        className="pk-blog-page-hero"
        title="Explore Hidden Kitchens"
        description="Verified home chefs and restaurants in Gombe. Explore their kitchens, then order seamlessly through Plokitch on WhatsApp."
      />

      <section className="pk-blog-page" aria-label="Kitchen listings">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <p className="pk-body text-center mx-auto" style={{ maxWidth: 640, color: "var(--pk-dark)" }}>
              No more guessing. Every kitchen on Plokitch is verified, so you can explore new flavours with complete confidence.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="pk-section-title text-center" style={{ marginBottom: 28 }}>
              How Ordering Works
            </h2>
            <ol className="pk-order-steps">
              {ORDER_STEPS.map((step, i) => (
                <li key={step.n} className="pk-order-step">
                  <span className="pk-order-step-num">{step.n}</span>
                  <h3 className="pk-order-step-title">{step.title}</h3>
                  <p className="pk-order-step-body">{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="pk-dark-card-grid" style={{ marginTop: 40 }}>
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

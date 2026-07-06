type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

function QuoteIcon() {
  return (
    <svg
      className="landing-testimonial-quote-icon"
      width="48"
      height="40"
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 0C12 0 6 4 4 10c-2 8 2 16 10 20l2-6c-4-2-6-6-4-10 1-2 3-4 6-4V0zm26 0c-6 0-12 4-14 10-2 8 2 16 10 20l2-6c-4-2-6-6-4-10 1-2 3-4 6-4V0z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Loafly testimonial — dark card, orange quotes, avatar + gold name */
export function TestimonialCard({ quote, name, role, image }: TestimonialCardProps) {
  return (
    <div className="landing-testimonial-card">
      <QuoteIcon />
      <p className="landing-testimonial-quote">{quote}</p>
      <div className="landing-testimonial-author">
        <img src={image} alt={name} className="landing-testimonial-avatar" loading="lazy" />
        <p className="landing-testimonial-name">{name}</p>
        <p className="landing-testimonial-role">{role}</p>
      </div>
    </div>
  );
}

export default TestimonialCard;

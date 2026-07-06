import { Link } from "react-router-dom";

type BakerCardProps = {
  name: string;
  role: string;
  image: string;
  href: string;
};

/** Loafly baker card — pill (144px radius), dark bg, name/role above portrait */
export function BakerCard({ name, role, image, href }: BakerCardProps) {
  return (
    <Link to={href} className="landing-baker-card">
      <div className="landing-baker-card-inner">
        <div className="landing-baker-card-head">
          <p className="landing-baker-name">{name}</p>
          <p className="landing-baker-role">{role}</p>
        </div>
        <figure className="landing-baker-card-figure">
          <img src={image} alt={name} loading="lazy" />
        </figure>
      </div>
    </Link>
  );
}

export default BakerCard;

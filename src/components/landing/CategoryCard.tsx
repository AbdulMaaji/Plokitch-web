import { Link } from "react-router-dom";

type CategoryCardProps = {
  name: string;
  image: string;
  href: string;
};

/** Loafly category — cutout image with dark pill label below */
export function CategoryCard({ name, image, href }: CategoryCardProps) {
  return (
    <Link to={href} className="landing-category-slide">
      <figure className="landing-category-slide-figure">
        <img src={image} alt={name} loading="lazy" />
      </figure>
      <div className="landing-category-slide-pill">
        <span>{name}</span>
      </div>
    </Link>
  );
}

export default CategoryCard;

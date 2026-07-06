import { Link } from "react-router-dom";
import type { ProductTheme } from "./plokitchHomeSpec";

type ProductCardProps = {
  name: string;
  price: string;
  image: string;
  href: string;
  theme: ProductTheme;
};

export default function ProductCard({ name, price, image, href, theme }: ProductCardProps) {
  return (
    <article className={`pk-product-card pk-product-card-${theme}`}>
      <img src={image} alt={name} className="pk-product-image" loading="lazy" />
      <h3 className="pk-product-name">{name}</h3>
      <p className="pk-product-price">{price}</p>
      <div className="pk-product-divider" aria-hidden="true" />
      <Link to={href} className="pk-product-cta">
        View Details
      </Link>
    </article>
  );
}

export const PRODUCT_CARD_THEMES: ProductTheme[] = ["brown", "orange", "dark"];

export function getProductCardTheme(index: number): ProductTheme {
  return PRODUCT_CARD_THEMES[index % PRODUCT_CARD_THEMES.length];
}

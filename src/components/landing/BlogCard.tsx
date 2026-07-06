import { Link } from "react-router-dom";

type BlogCardProps = {
  title: string;
  slug: string;
  image: string;
  cta?: string;
};

/** Loafly blog card — image top, dark panel bottom, orange View Details */
export function BlogCard({ title, slug, image, cta = "View Details" }: BlogCardProps) {
  return (
    <Link to={`/blog/${slug}`} className="landing-blog-card">
      <div className="landing-blog-card-image-wrap">
        <img src={image} alt={title} className="landing-blog-card-image" loading="lazy" />
      </div>
      <div className="landing-blog-card-body">
        <h4 className="landing-blog-card-title">{title}</h4>
        <span className="landing-blog-card-cta">{cta} &gt;</span>
      </div>
    </Link>
  );
}

export default BlogCard;

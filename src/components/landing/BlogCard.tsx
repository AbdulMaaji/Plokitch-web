import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES, type BlogPost } from "./constants";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link to={ROUTES.blogPost(post.slug)} className="pk-dark-listing-card">
      <div className="pk-dark-listing-card-image-wrap">
        <img src={post.image} alt={post.title} className="pk-dark-listing-card-image" loading="lazy" />
        <span className="pk-dark-listing-card-tag">{post.category}</span>
      </div>
      <div className="pk-dark-listing-card-body">
        <h2 className="pk-dark-listing-card-title">{post.title}</h2>
        <p className="pk-dark-listing-card-excerpt line-clamp-2">{post.excerpt}</p>
      </div>
      <div className="pk-dark-listing-card-footer">
        <span className="pk-dark-listing-card-cta">
          Read more <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

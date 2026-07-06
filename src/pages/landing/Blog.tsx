import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  ROUTES,
  type BlogCategory,
} from "@/components/landing/constants";

export default function Blog() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const activeCategory =
    categoryParam && BLOG_CATEGORIES.includes(categoryParam as BlogCategory)
      ? (categoryParam as BlogCategory)
      : null;

  const filtered = activeCategory
    ? BLOG_POSTS.filter((post) => post.category === activeCategory)
    : BLOG_POSTS;

  return (
    <LandingShell>
      <PageHero
        className="pk-blog-page-hero"
        title="From the Plokitch Kitchen"
        description="Tips, stories, and updates from the team building food delivery in Gombe."
      />

      <section className="pk-blog-page" aria-label="Blog posts">
        <div className="pk-page-wrap-full pk-page-stack">
          <Reveal>
            <div className="pk-shop-filters" role="tablist" aria-label="Filter by category">
              <Link
                to={ROUTES.blog}
                role="tab"
                aria-selected={!activeCategory}
                className={`pk-shop-filter-tab${!activeCategory ? " pk-shop-filter-tab-active" : ""}`}
              >
                All
              </Link>
              {BLOG_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`${ROUTES.blog}?category=${encodeURIComponent(cat)}`}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`pk-shop-filter-tab${activeCategory === cat ? " pk-shop-filter-tab-active" : ""}`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <Reveal>
              <div className="pk-blog-page-empty text-center py-12">
                <h2 className="pk-section-title" style={{ fontSize: "28px" }}>
                  No posts in this category yet
                </h2>
                <p className="pk-body mt-3">More stories coming soon.</p>
                <Link to={ROUTES.blog} className="pk-btn-primary mt-6">
                  View All Posts
                </Link>
              </div>
            </Reveal>
          ) : (
            <div className="pk-page-grid-3">
              {filtered.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <Link to={ROUTES.blogPost(post.slug)} className="pk-blog-card pk-blog-card-page">
                    <div className="pk-blog-card-image-wrap">
                      <img src={post.image} alt={post.title} className="pk-blog-card-image" loading="lazy" />
                      <span className="pk-blog-card-tag">{post.category}</span>
                    </div>
                    <div className="pk-blog-card-content">
                      <h2>{post.title}</h2>
                      <p className="line-clamp-2">{post.excerpt}</p>
                      <span className="pk-link inline-flex items-center gap-1 mt-4" style={{ fontSize: "14px" }}>
                        Read more <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}

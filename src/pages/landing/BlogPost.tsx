import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/landing/Footer";
import LandingShell from "@/components/landing/LandingShell";
import PageHero from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import { BLOG_POSTS, ROUTES } from "@/components/landing/constants";

const SURVEY_LINKS: Record<string, { label: string; href: string }[]> = {
  "building-plokitch-with-the-community": [
    { label: "Vendor Survey – Part 1", href: "https://tally.so/r/xXEv1J" },
    { label: "Vendor Survey – Part 2", href: "https://tally.so/r/obYQNX" },
    { label: "Consumer Survey", href: "https://tally.so/r/0Qzyr9" },
  ],
  "vendor-research-is-now-open": [
    { label: "Vendor Survey – Part 1", href: "https://tally.so/r/xXEv1J" },
    { label: "Vendor Survey – Part 2", href: "https://tally.so/r/obYQNX" },
  ],
  "help-us-understand-food-ordering-behaviour": [
    { label: "Consumer Survey", href: "https://tally.so/r/0Qzyr9" },
  ],
  "why-customer-discovery-before-launch": [
    { label: "Vendor Survey – Part 1", href: "https://tally.so/r/xXEv1J" },
    { label: "Vendor Survey – Part 2", href: "https://tally.so/r/obYQNX" },
    { label: "Consumer Survey", href: "https://tally.so/r/0Qzyr9" },
  ],
};

const URL_RE = /(https:\/\/tally\.so\/r\/\w+)/g;

function renderTextWithLinks(text: string) {
  const parts = text.split(URL_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (URL_RE.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="pk-link">
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const surveys = slug ? SURVEY_LINKS[slug] : undefined;

  if (!post) {
    return (
      <LandingShell title="Blog">
        <section className="pk-blog-page">
          <div className="pk-page-wrap text-center">
            <h1 className="pk-section-title pk-blog-page-title">Post not found</h1>
            <p className="pk-body pk-blog-page-body mt-4">This story may have moved or doesn&apos;t exist yet.</p>
            <Link to={ROUTES.blog} className="pk-btn-primary mt-8">
              Back to Blog
            </Link>
          </div>
        </section>
        <Footer />
      </LandingShell>
    );
  }

  const leadCount = Math.min(2, post.body.length);
  const leadParagraphs = post.body.slice(0, leadCount);
  const restParagraphs = post.body.slice(leadCount);

  return (
    <LandingShell title={post.title}>
      <PageHero
        className="pk-article-detail-hero"
        title={post.title}
        description={post.excerpt}
        align="left"
        compact
      >
        <Link
          to={ROUTES.blog}
          className="pk-link inline-flex items-center gap-2 mb-4"
          style={{ color: "rgba(255,246,217,0.65)" }}
        >
          <ArrowLeft size={18} strokeWidth={2} />
          Back to Blog
        </Link>
      </PageHero>

      <section className="pk-blog-page pk-blog-post-body pk-article-detail">
        <div className="pk-page-wrap-full pk-article-detail-content">
          <div className="pk-blog-post-grid">
            <Reveal className="pk-blog-post-grid-image">
              <div className="pk-blog-post-image-wrap">
                <img src={post.image} alt={post.title} className="pk-blog-post-image" />
                <span className="pk-blog-post-tag">{post.category}</span>
              </div>
            </Reveal>

            <Reveal className="pk-blog-post-grid-lead" delay={0.05}>
              <div className="pk-blog-post-lead">
                {leadParagraphs.map((paragraph, i) => (
                  <p key={i} className="pk-body pk-blog-page-body pk-blog-post-lead-text">
                    {renderTextWithLinks(paragraph)}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          {restParagraphs.length > 0 && (
            <article className="pk-blog-post-body-full">
              {restParagraphs.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="pk-body pk-blog-page-body pk-blog-post-body-text">{renderTextWithLinks(paragraph)}</p>
                </Reveal>
              ))}
            </article>
          )}

          {surveys && (
            <Reveal delay={0.1}>
              <div className="pk-article-detail-cta text-center">
                <p className="pk-body pk-blog-page-body" style={{ marginBottom: 16 }}>
                  Participate in our research and help shape Plokitch.
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {surveys.map((s) => (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="pk-btn-secondary">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}

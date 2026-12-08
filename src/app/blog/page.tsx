import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCallModal from '@/components/BookCallModal';
import { blogPosts } from '@/data/blogPosts';

export const metadata: Metadata = {
  title: 'B2B Web Engineering & SEO Blog | NexGrowth',
  description:
    'Actionable playbooks on website development, SaaS architecture, Next.js performance, Shopify stores, and technical SEO for Indian businesses.',
  alternates: {
    canonical: 'https://nexgrowth.in/blog',
  },
  openGraph: {
    title: 'B2B Web Engineering & SEO Blog | NexGrowth',
    description:
      'Practical engineering guides, Next.js playbooks, and technical SEO checklists for B2B growth in Ghaziabad, Noida, Delhi NCR & India.',
    url: 'https://nexgrowth.in/blog',
    siteName: 'NexGrowth',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NexGrowth Engineering & SEO Blog' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B2B Web Engineering & SEO Blog | NexGrowth',
    description:
      'Guides on custom web development, Next.js vs WordPress, and B2B technical SEO in India.',
    images: ['/og-image.png'],
    creator: '@nexgrowth',
  },
};

interface BlogIndexProps {
  searchParams?: Promise<{ q?: string }>;
}

export default async function BlogPage({ searchParams }: BlogIndexProps) {
  const resolved = searchParams ? await searchParams : {};
  const query = (resolved?.q || '').trim().toLowerCase();

  const filteredPosts = query
    ? blogPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.tag.toLowerCase().includes(query) ||
          p.primaryKeyword.toLowerCase().includes(query)
      )
    : blogPosts;

  return (
    <div style={{ backgroundColor: '#f4f2ea', color: '#171916', minHeight: '100vh', position: 'relative' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nexgrowth.in' },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://nexgrowth.in/blog' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: 'NexGrowth Engineering & Technical SEO Publication',
              url: 'https://nexgrowth.in/blog',
              blogPost: blogPosts.map((p) => ({
                '@type': 'BlogPosting',
                headline: p.title,
                url: `https://nexgrowth.in/blog/${p.slug}`,
                datePublished: p.isoDate,
              })),
            },
          ]),
        }}
      />

      <Navbar />

      <main style={{ paddingTop: 'clamp(110px, 14vh, 150px)', paddingBottom: '7rem' }}>
        <div className="flow-container" style={{ maxWidth: '1120px' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2.5rem',
              fontFamily: 'var(--font-inter), Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#50534b',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <Link href="/" style={{ color: '#50534b' }}>
              Home
            </Link>
            <span style={{ opacity: 0.35 }}>/</span>
            <span style={{ color: '#171916', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e5ff3d', display: 'inline-block' }} />
              Blog
            </span>
          </nav>

          {/* Hero Header */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <span className="flow-tag">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#171916' }} />
                Engineering &amp; Growth Insights
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
                lineHeight: 1.0,
                fontWeight: 700,
                color: '#171916',
                letterSpacing: '-0.025em',
                marginBottom: '1.5rem',
              }}
            >
              B2B Custom Software &amp; Technical SEO Playbooks
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '1.15rem',
                lineHeight: 1.6,
                color: '#50534b',
                maxWidth: '720px',
                marginBottom: '2rem',
              }}
            >
              Practical engineering playbooks, website conversion strategies, and search engine optimization guides for growing businesses across Ghaziabad, Noida, Delhi NCR, and India.
            </p>

            {/* Working Search Form matching WebSite SearchAction */}
            <form
              action="/blog"
              method="GET"
              style={{ display: 'flex', gap: '0.75rem', maxWidth: '520px', flexWrap: 'wrap' }}
            >
              <input
                type="search"
                name="q"
                defaultValue={resolved?.q || ''}
                placeholder="Search articles (e.g. Ghaziabad, Next.js, SEO)..."
                aria-label="Search blog articles"
                style={{
                  flex: 1,
                  minWidth: '220px',
                  padding: '0.8rem 1.15rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(23, 25, 22, 0.16)',
                  backgroundColor: '#ffffff',
                  color: '#171916',
                  fontSize: '0.9375rem',
                  outline: 'none',
                }}
              />
              <button type="submit" className="btn-primary-lime" style={{ padding: '0.8rem 1.5rem' }}>
                Search
              </button>
              {query && (
                <Link href="/blog" className="btn-secondary-outline" style={{ padding: '0.8rem 1.25rem' }}>
                  Clear
                </Link>
              )}
            </form>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length === 0 ? (
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                padding: '3rem',
                textAlign: 'center',
                marginBottom: '4rem',
                border: '1px solid rgba(23, 25, 22, 0.08)',
              }}
            >
              <p style={{ fontSize: '1.1rem', color: '#50534b', marginBottom: '1.5rem' }}>
                No articles matched &ldquo;{resolved?.q}&rdquo;.
              </p>
              <Link href="/blog" className="btn-primary-lime">
                View All Articles
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1.75rem',
                marginBottom: '5rem',
              }}
            >
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '24px',
                    border: '1px solid rgba(23, 25, 22, 0.08)',
                    padding: 'clamp(2rem, 3.5vw, 2.5rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 8px 30px rgba(23, 25, 22, 0.03)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  }}
                >
                  <div>
                    <div style={{ marginBottom: '1.25rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-inter), Inter, sans-serif',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          backgroundColor: '#f4f2ea',
                          color: '#171916',
                          padding: '0.35rem 0.85rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(23, 25, 22, 0.08)',
                          display: 'inline-block',
                        }}
                      >
                        {post.tag}
                      </span>
                    </div>

                    <h2
                      className="font-display"
                      style={{
                        fontSize: '1.45rem',
                        lineHeight: 1.2,
                        fontWeight: 700,
                        color: '#171916',
                        letterSpacing: '-0.02em',
                        marginBottom: '1rem',
                      }}
                    >
                      {post.title}
                    </h2>

                    <p
                      style={{
                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                        fontSize: '0.9375rem',
                        lineHeight: 1.6,
                        color: '#50534b',
                        marginBottom: '2rem',
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid rgba(23, 25, 22, 0.08)',
                      paddingTop: '1.25rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: '#50534b',
                      fontFamily: 'var(--font-inter), Inter, sans-serif',
                    }}
                  >
                    <span>
                      {post.date} · {post.readTime}
                    </span>
                    <span style={{ color: '#171916', fontWeight: 700 }}>Read Guide →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Bottom Dark CTA Card */}
          <div
            style={{
              backgroundColor: '#171916',
              color: '#f4f2ea',
              borderRadius: '24px',
              padding: 'clamp(2.5rem, 5vw, 4rem)',
              textAlign: 'center',
              border: '1px solid rgba(244, 242, 234, 0.12)',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.25)',
            }}
          >
            <div style={{ marginBottom: '1rem' }}>
              <span className="flow-tag-dark">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e5ff3d' }} />
                Get Started
              </span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '1rem',
                color: '#f4f2ea',
              }}
            >
              Ready to scale your digital presence?
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '1.05rem',
                lineHeight: 1.6,
                color: 'rgba(244, 242, 234, 0.7)',
                maxWidth: '580px',
                margin: '0 auto 2.5rem',
              }}
            >
              We design, engineer, and optimize custom B2B web applications, Shopify stores, and technical SEO systems that generate qualified leads.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary-lime">
                Request a Proposal →
              </Link>
              <Link
                href="/services"
                style={{
                  padding: '0.875rem 1.75rem',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-inter), Inter, sans-serif',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: '#f4f2ea',
                  backgroundColor: 'transparent',
                  border: '1px solid rgba(244, 242, 234, 0.25)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BookCallModal />
    </div>
  );
}

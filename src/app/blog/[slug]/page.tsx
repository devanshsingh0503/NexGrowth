import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCallModal from '@/components/BookCallModal';
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | NexGrowth' };
  }

  const canonicalUrl = `https://nexgrowth.in/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [post.primaryKeyword, post.tag, 'NexGrowth blog', 'B2B web development India'],
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: canonicalUrl,
      siteName: 'NexGrowth',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: post.title }],
      locale: 'en_IN',
      type: 'article',
      publishedTime: post.isoDate,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.metaDescription,
      images: ['/og-image.png'],
      creator: '@nexgrowth',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const canonicalUrl = `https://nexgrowth.in/blog/${post.slug}`;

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
                { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: post.title,
              description: post.metaDescription,
              datePublished: post.isoDate,
              dateModified: post.isoDate,
              image: 'https://nexgrowth.in/og-image.png',
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonicalUrl,
              },
              author: {
                '@type': 'Organization',
                name: 'NexGrowth Engineering & SEO Team',
                url: 'https://nexgrowth.in/about',
              },
              publisher: {
                '@type': 'Organization',
                '@id': 'https://nexgrowth.in/#organization',
                name: 'NexGrowth',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://nexgrowth.in/icon.png',
                },
              },
            },
            ...(post.faqs.length > 0
              ? [
                  {
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: post.faqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.q,
                      acceptedAnswer: { '@type': 'Answer', text: faq.a },
                    })),
                  },
                ]
              : []),
          ]),
        }}
      />

      <Navbar />

      <main style={{ paddingTop: 'clamp(110px, 14vh, 150px)', paddingBottom: '7rem' }}>
        <article className="flow-container" style={{ maxWidth: '880px' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2.25rem',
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
            <Link href="/blog" style={{ color: '#50534b' }}>
              Blog
            </Link>
            <span style={{ opacity: 0.35 }}>/</span>
            <span style={{ color: '#171916', fontWeight: 700 }}>{post.tag}</span>
          </nav>

          {/* Header */}
          <header style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              <span className="flow-tag">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#171916' }} />
                {post.tag}
              </span>
              <span style={{ fontSize: '0.85rem', color: '#50534b', fontWeight: 600 }}>
                {post.date} · {post.readTime}
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                lineHeight: 1.04,
                fontWeight: 700,
                color: '#171916',
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem',
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '1.15rem',
                lineHeight: 1.65,
                color: '#50534b',
              }}
            >
              {post.excerpt}
            </p>
          </header>

          {/* Main Article Body */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              border: '1px solid rgba(23, 25, 22, 0.08)',
              padding: 'clamp(2rem, 4vw, 3.25rem)',
              marginBottom: '2.5rem',
              boxShadow: '0 8px 30px rgba(23, 25, 22, 0.03)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {post.sections.map((section, sIdx) => (
                <section key={sIdx}>
                  <h2
                    className="font-display"
                    style={{
                      fontSize: '1.65rem',
                      lineHeight: 1.15,
                      color: '#171916',
                      marginBottom: '1rem',
                    }}
                  >
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      style={{
                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                        fontSize: '1.02rem',
                        lineHeight: 1.75,
                        color: '#2b2e28',
                        marginBottom: pIdx < section.paragraphs.length - 1 || section.bullets ? '1rem' : 0,
                      }}
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '1rem 0 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                      }}
                    >
                      {section.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          style={{
                            backgroundColor: '#f4f2ea',
                            padding: '1rem 1.25rem',
                            borderRadius: '14px',
                            border: '1px solid rgba(23, 25, 22, 0.06)',
                            fontFamily: 'var(--font-inter), Inter, sans-serif',
                            fontSize: '0.96rem',
                            lineHeight: 1.6,
                            color: '#171916',
                          }}
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* Author & Editorial Transparency Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              border: '1px solid rgba(23, 25, 22, 0.08)',
              padding: '1.75rem 2rem',
              marginBottom: '2.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#50534b' }}>
                Authored &amp; Technical Review
              </div>
              <div className="font-display" style={{ fontSize: '1.25rem', color: '#171916', marginTop: '0.2rem' }}>
                NexGrowth Engineering &amp; SEO Team
              </div>
              <p style={{ fontSize: '0.875rem', color: '#50534b', marginTop: '0.25rem' }}>
                Practical engineering and search optimization guidance for businesses in Ghaziabad, Noida, Delhi NCR &amp; India.
              </p>
            </div>
            <Link href="/about" className="btn-secondary-outline" style={{ fontSize: '0.85rem', padding: '0.65rem 1.25rem' }}>
              About Our Team →
            </Link>
          </div>

          {/* FAQs */}
          {post.faqs.length > 0 && (
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                border: '1px solid rgba(23, 25, 22, 0.08)',
                padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                marginBottom: '2.5rem',
              }}
            >
              <h2 className="font-display" style={{ fontSize: '1.65rem', color: '#171916', marginBottom: '1.25rem' }}>
                Common Questions
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {post.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    style={{
                      backgroundColor: '#f4f2ea',
                      borderRadius: '14px',
                      padding: '1.25rem 1.5rem',
                    }}
                  >
                    <h3 className="font-display" style={{ fontSize: '1.15rem', color: '#171916', marginBottom: '0.45rem' }}>
                      {faq.q}
                    </h3>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#50534b' }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contextual Internal Links to Commercial Services */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.45rem', color: '#171916', marginBottom: '1rem' }}>
              Explore Related NexGrowth Services
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {post.relatedServices.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(23, 25, 22, 0.12)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#171916',
                  }}
                >
                  {srv.label} →
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Dark Conversion CTA */}
          <div
            style={{
              backgroundColor: '#171916',
              color: '#f4f2ea',
              borderRadius: '24px',
              padding: 'clamp(2.25rem, 4.5vw, 3.5rem)',
              textAlign: 'center',
            }}
          >
            <h2 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
              Need Help Executing This for Your Business?
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                color: 'rgba(244, 242, 234, 0.72)',
                maxWidth: '540px',
                margin: '0 auto 2rem',
                lineHeight: 1.6,
              }}
            >
              Speak directly with a NexGrowth engineer or technical SEO strategist for a custom site audit and scope plan.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary-lime">
                Get a Custom Proposal →
              </Link>
              <Link
                href="/blog"
                className="btn-secondary-outline"
                style={{ color: '#f4f2ea', borderColor: 'rgba(244, 242, 234, 0.3)' }}
              >
                Back to All Articles
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
      <BookCallModal />
    </div>
  );
}

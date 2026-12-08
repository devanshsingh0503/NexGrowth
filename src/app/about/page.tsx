import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookCallModal from '@/components/BookCallModal';

export const metadata: Metadata = {
  title: 'About NexGrowth | Web & Software Engineering Team India',
  description:
    'Meet NexGrowth: a B2B web design, Next.js software engineering, and technical SEO agency serving businesses in Ghaziabad, Noida, Delhi NCR & India.',
  alternates: {
    canonical: 'https://nexgrowth.in/about',
  },
  openGraph: {
    title: 'About NexGrowth | Web & Software Engineering Team India',
    description:
      'Custom Next.js websites, SaaS web applications, Shopify stores, and technical SEO engineered for growth in Ghaziabad, Noida, Delhi NCR & India.',
    url: 'https://nexgrowth.in/about',
    siteName: 'NexGrowth',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'About NexGrowth India' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About NexGrowth | Web & Software Engineering Team India',
    description:
      'Custom B2B web engineering, SaaS dashboards, and technical SEO built in Ghaziabad & Delhi NCR.',
    images: ['/og-image.png'],
    creator: '@nexgrowth',
  },
};

export default function AboutPage() {
  const pillars = [
    {
      num: '01',
      title: 'Engineering First, Templates Never',
      desc: 'We build bespoke Next.js, React, and TypeScript platforms engineered cleanly from the ground up — avoiding bloated page builders that slow down mobile users and limit search rankings.',
    },
    {
      num: '02',
      title: 'Full Code & IP Ownership',
      desc: 'Every client receives clean, documented Git repositories and complete ownership of their domain, hosting, and intellectual property upon launch — zero agency lock-in.',
    },
    {
      num: '03',
      title: 'Built for Search & Conversion Together',
      desc: 'Traffic without conversions wastes budget, and a polished interface without organic visibility stays invisible. We unify Core Web Vitals, JSON-LD schema, and conversion-focused UX from day one.',
    },
    {
      num: '04',
      title: 'Rooted in Delhi NCR, Serving Worldwide',
      desc: 'Operating across Ghaziabad, Noida, and Delhi NCR, we partner closely with Indian industrial firms, startups, D2C brands, and international B2B teams.',
    },
  ];

  const capabilities = [
    { name: 'Custom Website Development', href: '/services/web-development' },
    { name: 'SaaS & Software Engineering', href: '/services/software-development' },
    { name: 'Shopify & E-Commerce', href: '/services/shopify-development' },
    { name: 'Website Redesign & Migration', href: '/services/website-redesign' },
    { name: 'Technical SEO & Local Search', href: '/services/seo' },
    { name: 'Google & Meta Ads Funnels', href: '/services/google-ads' },
  ];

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
                { '@type': 'ListItem', position: 2, name: 'About', item: 'https://nexgrowth.in/about' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'AboutPage',
              name: 'About NexGrowth',
              url: 'https://nexgrowth.in/about',
              description:
                'NexGrowth is a B2B website development, custom software engineering, and technical SEO agency serving Ghaziabad, Noida, Delhi NCR, and clients across India.',
              mainEntity: {
                '@type': 'Organization',
                '@id': 'https://nexgrowth.in/#organization',
                name: 'NexGrowth',
                url: 'https://nexgrowth.in',
              },
            },
          ]),
        }}
      />

      <Navbar />

      <main style={{ paddingTop: 'clamp(110px, 14vh, 150px)', paddingBottom: '7rem' }}>
        <div className="flow-container" style={{ maxWidth: '1040px' }}>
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
              gap: '0.5rem',
            }}
          >
            <Link href="/" style={{ color: '#50534b' }}>
              Home
            </Link>
            <span style={{ opacity: 0.35 }}>/</span>
            <span style={{ color: '#171916', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e5ff3d', display: 'inline-block' }} />
              About NexGrowth
            </span>
          </nav>

          {/* Hero */}
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <span className="flow-tag">
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#171916' }} />
                B2B PRODUCT ENGINEERING &amp; DIGITAL GROWTH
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
              ENGINEERING DIGITAL PLATFORMS BUILT TO WIN CUSTOMERS.
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '1.1875rem',
                lineHeight: 1.65,
                color: '#50534b',
                maxWidth: '780px',
                marginBottom: '2.25rem',
              }}
            >
              NexGrowth partners with ambitious founders, small businesses, manufacturers, and B2B companies across Ghaziabad, Noida, Delhi NCR, and India to build custom websites, SaaS web applications, Shopify stores, and technical SEO systems that generate measurable pipeline.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary-lime">
                <span>Start a Project</span>
                <span>→</span>
              </Link>
              <Link href="/services" className="btn-secondary-outline">
                Explore All Services
              </Link>
            </div>
          </div>

          {/* Core Operating Principles */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.75rem',
              marginBottom: '4rem',
            }}
          >
            {pillars.map((p) => (
              <div
                key={p.num}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  border: '1px solid rgba(23, 25, 22, 0.08)',
                  padding: '2.25rem',
                  boxShadow: '0 8px 30px rgba(23, 25, 22, 0.03)',
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#171916',
                    backgroundColor: '#e5ff3d',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    display: 'inline-block',
                    marginBottom: '1.25rem',
                  }}
                >
                  {p.num}
                </span>
                <h2
                  className="font-display"
                  style={{ fontSize: '1.5rem', lineHeight: 1.15, color: '#171916', marginBottom: '0.75rem' }}
                >
                  {p.title}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-inter), Inter, sans-serif',
                    fontSize: '0.95rem',
                    lineHeight: 1.65,
                    color: '#50534b',
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Regional Service Coverage & Capabilities Links */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              border: '1px solid rgba(23, 25, 22, 0.08)',
              padding: 'clamp(2rem, 4vw, 3rem)',
              marginBottom: '4rem',
            }}
          >
            <h2 className="font-display" style={{ fontSize: '2rem', color: '#171916', marginBottom: '1rem' }}>
              Regional Focus &amp; Core Capabilities
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '1rem',
                lineHeight: 1.7,
                color: '#50534b',
                marginBottom: '2rem',
              }}
            >
              From industrial hubs in <strong>Ghaziabad</strong> (Sahibabad, Kavi Nagar, Indirapuram, Raj Nagar) and IT corridors in <strong>Noida</strong> (Sector 62, Sector 125) to enterprise teams across <strong>Delhi NCR</strong> and remote founders worldwide, our engineering pods deliver fast turnaround without compromising code quality.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {capabilities.map((cap) => (
                <Link
                  key={cap.href}
                  href={cap.href}
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: '14px',
                    backgroundColor: '#f4f2ea',
                    border: '1px solid rgba(23, 25, 22, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    color: '#171916',
                  }}
                >
                  <span>{cap.name}</span>
                  <span>→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Dark Bottom CTA */}
          <div
            style={{
              backgroundColor: '#171916',
              color: '#f4f2ea',
              borderRadius: '24px',
              padding: 'clamp(2.5rem, 5vw, 4rem)',
              textAlign: 'center',
            }}
          >
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>
              LET&apos;S BUILD SOMETHING THAT COMPOUNDS.
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                color: 'rgba(244, 242, 234, 0.72)',
                maxWidth: '580px',
                margin: '0 auto 2rem',
                lineHeight: 1.6,
              }}
            >
              Speak directly with an engineer about your website, custom software roadmap, or search visibility goals.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-primary-lime">
                Request a Proposal →
              </Link>
              <a
                href="https://wa.me/918052731617?text=Hi%20NexGrowth%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-outline"
                style={{ color: '#f4f2ea', borderColor: 'rgba(244, 242, 234, 0.3)' }}
              >
                WhatsApp +91 8052731617 ↗
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BookCallModal />
    </div>
  );
}

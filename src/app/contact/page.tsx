import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BookCallModal from '@/components/BookCallModal';

export const metadata: Metadata = {
  title: 'Contact NexGrowth | Book a Discovery Call or Free Audit',
  description:
    'Start your web, SaaS, Shopify, or SEO project with NexGrowth. Request a custom scope proposal or book a 15-minute call with our engineering team.',
  alternates: {
    canonical: 'https://nexgrowth.in/contact',
  },
  openGraph: {
    title: 'Contact NexGrowth | Book a Discovery Call or Free Audit',
    description:
      'Discuss your custom website, SaaS application, Shopify store, or technical SEO roadmap with NexGrowth in Ghaziabad, Noida, Delhi NCR & India.',
    url: 'https://nexgrowth.in/contact',
    siteName: 'NexGrowth',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Contact NexGrowth' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact NexGrowth | Book a Discovery Call or Free Audit',
    description:
      'Get a custom proposal or book a 15-minute engineering discovery call with NexGrowth.',
    images: ['/og-image.png'],
    creator: '@nexgrowth',
  },
};

export default function ContactPage() {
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
                { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://nexgrowth.in/contact' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'ContactPage',
              name: 'Contact NexGrowth',
              url: 'https://nexgrowth.in/contact',
              description:
                'Contact NexGrowth for custom B2B website development, SaaS engineering, Shopify storefronts, and technical SEO across Ghaziabad, Noida, Delhi NCR & India.',
              mainEntity: {
                '@type': 'Organization',
                '@id': 'https://nexgrowth.in/#organization',
                name: 'NexGrowth',
                telephone: '+918052731617',
                email: 'devanshnexgrowth@gmail.com',
              },
            },
          ]),
        }}
      />

      <Navbar />

      <main style={{ paddingTop: 'clamp(110px, 14vh, 150px)' }}>
        <div className="flow-container" style={{ maxWidth: '1020px', marginBottom: '1rem' }}>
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
              gap: '0.5rem',
            }}
          >
            <Link href="/" style={{ color: '#50534b' }}>
              Home
            </Link>
            <span style={{ opacity: 0.35 }}>/</span>
            <span style={{ color: '#171916', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#e5ff3d', display: 'inline-block' }} />
              Contact
            </span>
          </nav>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
              lineHeight: 1.0,
              fontWeight: 700,
              color: '#171916',
              letterSpacing: '-0.025em',
              marginBottom: '1.25rem',
            }}
          >
            DISCUSS YOUR WEBSITE, SOFTWARE OR SEO PROJECT.
          </h1>

          {/* Direct Contact Channels Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginTop: '2rem',
            }}
          >
            <a
              href="https://wa.me/918052731617?text=Hi%20NexGrowth%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: '#171916',
                color: '#f4f2ea',
                padding: '1.35rem 1.5rem',
                borderRadius: '18px',
                border: '1px solid #e5ff3d',
              }}
            >
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e5ff3d', fontWeight: 700 }}>
                Instant Response
              </span>
              <div className="font-display" style={{ fontSize: '1.25rem', marginTop: '0.35rem' }}>
                WhatsApp Chat ↗
              </div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(244, 242, 234, 0.7)', marginTop: '0.2rem' }}>
                +91 8052731617
              </div>
            </a>

            <a
              href="tel:+918052731617"
              style={{
                backgroundColor: '#ffffff',
                color: '#171916',
                padding: '1.35rem 1.5rem',
                borderRadius: '18px',
                border: '1px solid rgba(23, 25, 22, 0.08)',
              }}
            >
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#50534b', fontWeight: 700 }}>
                Direct Phone
              </span>
              <div className="font-display" style={{ fontSize: '1.25rem', marginTop: '0.35rem' }}>
                +91 8052731617
              </div>
              <div style={{ fontSize: '0.85rem', color: '#50534b', marginTop: '0.2rem' }}>
                Mon–Sat · 10 AM – 7 PM IST
              </div>
            </a>

            <a
              href="mailto:devanshnexgrowth@gmail.com"
              style={{
                backgroundColor: '#ffffff',
                color: '#171916',
                padding: '1.35rem 1.5rem',
                borderRadius: '18px',
                border: '1px solid rgba(23, 25, 22, 0.08)',
              }}
            >
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#50534b', fontWeight: 700 }}>
                Project Brief Email
              </span>
              <div className="font-display" style={{ fontSize: '1.15rem', marginTop: '0.35rem', wordBreak: 'break-all' }}>
                devanshnexgrowth@gmail.com
              </div>
              <div style={{ fontSize: '0.85rem', color: '#50534b', marginTop: '0.2rem' }}>
                Replies within 24 hours
              </div>
            </a>
          </div>
        </div>

        {/* Main Interactive Contact Section */}
        <ContactSection />
      </main>

      <Footer />
      <BookCallModal />
    </div>
  );
}

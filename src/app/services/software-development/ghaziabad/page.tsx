import type { Metadata } from 'next';
import ServicePageTemplate from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Software Development Company in Ghaziabad | NexGrowth',
  description:
    'Custom ERP modules, inventory portals, B2B SaaS dashboards & workflow automation built for Ghaziabad & Sahibabad enterprises by NexGrowth.',
  alternates: {
    canonical: 'https://nexgrowth.in/services/software-development/ghaziabad',
  },
  keywords: [
    'Software development company in Ghaziabad',
    'Custom software development Ghaziabad',
    'SaaS development company Ghaziabad',
    'Inventory ERP software Sahibabad Kavi Nagar',
    'B2B web application development Ghaziabad',
  ],
  openGraph: {
    title: 'Software Development Company in Ghaziabad | NexGrowth',
    description:
      'Custom operational software, SaaS portals, and workflow automation for manufacturers, distributors, and startups in Ghaziabad.',
    url: 'https://nexgrowth.in/services/software-development/ghaziabad',
    siteName: 'NexGrowth',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Software Development Company in Ghaziabad' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Development Company in Ghaziabad | NexGrowth',
    description:
      'Custom B2B software, ERP portals, and SaaS dashboards engineered for Ghaziabad businesses.',
    images: ['/og-image.png'],
    creator: '@nexgrowth',
  },
};

export default function GhaziabadSoftwareDevelopmentPage() {
  const faqs = [
    {
      q: 'What custom software solutions do Ghaziabad manufacturers and distributors need most?',
      a: 'Businesses in Sahibabad, Kavi Nagar, and Loni typically need custom dealer ordering portals, raw-material and dispatch inventory dashboards, automated GST/quotation generators, and real-time logistics tracking panels that integrate cleanly with Tally or existing ERPs.',
    },
    {
      q: 'Can you replace spreadsheets and manual WhatsApp order tracking with a web portal?',
      a: 'Yes. We convert repetitive Excel and manual approval workflows into centralized cloud web applications where sales teams, factory supervisors, and B2B buyers access accurate live records on mobile or desktop.',
    },
    {
      q: 'Do we retain complete source code and database ownership?',
      a: 'Yes. Upon deployment, NexGrowth transfers full repository access, database ownership, and intellectual property rights directly to your organization with zero recurring vendor lock-in.',
    },
    {
      q: 'How do you handle meetings and ongoing support in Ghaziabad?',
      a: 'We work directly with founders and operations heads across Raj Nagar, Indirapuram, Vaishali, and Sahibabad through scheduled consultations, milestone sprint demos, and responsive WhatsApp/phone engineering support.',
    },
  ];

  const schemaScripts = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nexgrowth.in' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://nexgrowth.in/services' },
              { '@type': 'ListItem', position: 3, name: 'Software Development', item: 'https://nexgrowth.in/services/software-development' },
              { '@type': 'ListItem', position: 4, name: 'Ghaziabad', item: 'https://nexgrowth.in/services/software-development/ghaziabad' },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Custom Software Development in Ghaziabad',
            provider: {
              '@type': 'ProfessionalService',
              name: 'NexGrowth',
              url: 'https://nexgrowth.in',
              telephone: '+918052731617',
              email: 'devanshnexgrowth@gmail.com',
            },
            areaServed: [
              'Ghaziabad',
              'Sahibabad Industrial Area',
              'Kavi Nagar',
              'Indirapuram',
              'Vaishali',
              'Raj Nagar',
              'Delhi NCR',
            ],
            description:
              'Custom web applications, B2B dealer portals, SaaS platforms, and workflow automation engineered for Ghaziabad enterprises.',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />
    </>
  );

  return (
    <ServicePageTemplate
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'Software Development', href: '/services/software-development' },
        { name: 'Ghaziabad' },
      ]}
      badge="GHAZIABAD CUSTOM SOFTWARE & B2B PORTALS"
      title="Software Development Company in Ghaziabad"
      subtitle="Engineering custom operational portals, dealer management platforms, and scalable SaaS applications built for Ghaziabad manufacturers, logistics operators, and growth-stage startups."
      primaryCtaHref="/contact"
      secondaryCtaHref="/contact"
      whyChooseTitle="Why Ghaziabad Enterprises Build Custom Software with NexGrowth"
      whyChooseContent={
        <>
          <p style={{ marginBottom: '1.25rem' }}>
            Across Sahibabad Industrial Area, Kavi Nagar, Loni, and commercial hubs like Indirapuram and Raj Nagar, mid-sized manufacturers, exporters, and service firms outgrow generic spreadsheets and rigid off-the-shelf CRMs quickly. Manual dispatch tracking, fragmented dealer price lists, and disconnected quotation tools slow down revenue operations.
          </p>
          <p>
            As a specialized software development company serving Ghaziabad and Delhi NCR, NexGrowth designs reliable, cloud-native web applications tailored directly to your workflows — built on Next.js, TypeScript, Node.js, and PostgreSQL so your teams get desktop power and smooth mobile responsiveness in one system.
          </p>
        </>
      }
      servicesTitle="Custom Software Solutions for Ghaziabad Businesses"
      servicesSubtitle="Purpose-built platforms designed to eliminate manual bottlenecks and centralize operations:"
      servicesList={[
        {
          title: 'B2B Dealer & Distributor Portals',
          desc: 'Self-service portals where regional distributors place bulk orders, download invoices, and check live stock availability.',
        },
        {
          title: 'Custom Inventory & Dispatch Dashboards',
          desc: 'Track warehouse inventory, factory production batches, fleet dispatches, and delivery statuses in real time.',
        },
        {
          title: 'SaaS Product Engineering',
          desc: 'Multi-tenant cloud applications with role-based permissions, subscription billing, and clean analytics interfaces.',
        },
        {
          title: 'API & Legacy System Integrations',
          desc: 'Connect CRM, accounting workflows, WhatsApp notifications, and automated PDF reporting under unified APIs.',
        },
      ]}
      benefitsTitle="Operational Impact"
      benefitsSubtitle="Practical engineering advantages for Ghaziabad & NCR leadership teams:"
      benefitsList={[
        {
          tag: 'Automation',
          title: 'Eliminate Manual Re-Entry',
          desc: 'Connect sales quotes, approvals, and dispatch status updates automatically without error-prone spreadsheets.',
        },
        {
          tag: 'Control',
          title: 'Role-Based Access Security',
          desc: 'Granular permissions separate admin, accounts, warehouse, and client views securely.',
        },
        {
          tag: 'Ownership',
          title: '100% Codebase Rights',
          desc: 'Clean TypeScript architecture and full repository ownership with zero per-seat SaaS inflation.',
        },
      ]}
      processTitle="Our Software Delivery Lifecycle"
      processSubtitle="Transparent two-week sprint cycles from discovery to production:"
      processList={[
        {
          num: '01',
          title: 'Workflow Mapping & Scope Definition',
          desc: 'Audit existing spreadsheets, bottlenecks, and approval steps to lock clear technical specifications.',
        },
        {
          num: '02',
          title: 'Database & UI Architecture',
          desc: 'Model relational schemas and prototype clean, intuitive dashboards tailored for non-technical staff.',
        },
        {
          num: '03',
          title: 'Full-Stack Agile Engineering',
          desc: 'Build modular Next.js frontends and secure API backends with testable staging previews every sprint.',
        },
        {
          num: '04',
          title: 'QA Verification & Team Onboarding',
          desc: 'Load testing, security hardening, production cloud deployment, and hands-on training for your team.',
        },
      ]}
      midPageCta={{
        tag: 'GHAZIABAD ENGINEERING CONSULTATION',
        title: 'Still running core operations on spreadsheets?',
        desc: 'Book a free 15-minute technical scoping call to map how a custom web portal can streamline your Ghaziabad operations.',
        buttonText: 'Discuss Your Software Scope',
        buttonHref: '/contact',
      }}
      techTitle="Production Software Stack"
      techIntro="Proven open-standard frameworks built for speed, maintainability, and long-term scale:"
      techTags={['Next.js', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS / Vercel', 'Tailwind CSS']}
      industriesTitle="Ghaziabad Sectors We Build Software For"
      industriesIntro="Tailored engineering for Western UP and Delhi NCR industries:"
      industriesList={[
        {
          title: 'Industrial Manufacturing (Sahibabad / Kavi Nagar)',
          desc: 'Custom RFQ estimators, production logs, and vendor compliance portals.',
        },
        {
          title: 'Logistics & Supply Chain',
          desc: 'Consignment trackers, warehouse manifests, and automated client status alerts.',
        },
        {
          title: 'Healthcare & Diagnostics',
          desc: 'Patient appointment portals, digital report delivery, and staff scheduling tools.',
        },
        {
          title: 'Startups & B2B SaaS (Indirapuram / Vaishali)',
          desc: 'MVP launches, subscription dashboards, and customer-facing web applications.',
        },
      ]}
      faqsTitle="Ghaziabad Software Development FAQs"
      faqsList={faqs}
      bottomCta={{
        tag: 'START BUILDING',
        title: 'Need reliable custom software engineered for your Ghaziabad business?',
        desc: 'Share your operational requirements and get a realistic architecture plan and scope proposal.',
        buttonText: 'Request Custom Scope Proposal',
        buttonHref: '/contact',
      }}
      schemaScripts={schemaScripts}
    />
  );
}

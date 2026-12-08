'use client';

import { trackEvent } from '@/lib/analytics';

export default function WhatsAppFloat() {
  const whatsappUrl =
    'https://wa.me/918052731617?text=Hi%20NexGrowth%2C%20I%20would%20like%20to%20discuss%20a%20website%20%2F%20software%20project.';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NexGrowth on WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 90,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55rem',
        backgroundColor: '#171916',
        color: '#f4f2ea',
        border: '1.5px solid #e5ff3d',
        borderRadius: '9999px',
        padding: '0.7rem 1.15rem',
        fontFamily: 'var(--font-inter), Inter, sans-serif',
        fontSize: '0.8125rem',
        fontWeight: 700,
        letterSpacing: '0.03em',
        boxShadow: '0 12px 30px rgba(23, 25, 22, 0.25)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#e5ff3d',
          display: 'inline-block',
        }}
      />
      <span>WhatsApp</span>
    </a>
  );
}

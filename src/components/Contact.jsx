import { config } from '../config.js';

// Contact call to action with the animated box background.
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Contact({ v }) {
  return (
    <>
      <section id="contact" style={{ padding: '24px 0 32px' }}>
        <div
          className="grid-bg fxwrap"
          style={{
            border: '1px solid #1E2230',
            borderRadius: '24px',
            padding: '56px 40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '18px',
          }}
        >
          <canvas className="fxcv" ref={v.fxContact} aria-hidden="true"></canvas>
          <div className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
            07 / contact
          </div>
          <h2
            style={{ margin: '0', fontSize: 'clamp(40px, 3.4vw, 66px)', lineHeight: '1.05', letterSpacing: '-0.03em' }}
          >
            <span className="wv" style={{ animationRange: 'entry 0% entry 35%' }}>
              Let's
            </span>{' '}
            <span className="wv" style={{ animationRange: 'entry 7% entry 42%' }}>
              ship
            </span>{' '}
            <span className="wv" style={{ animationRange: 'entry 14% entry 49%' }}>
              it
            </span>{' '}
            <span className="wv" style={{ animationRange: 'entry 21% entry 56%' }}>
              <span style={{ color: '#C6F432' }}>bug-free.</span>
            </span>
          </h2>
          <p style={{ margin: '0', fontSize: '17px', color: '#9AA0B2' }}>
            Open to onsite and remote QA Engineer roles, and happy to relocate to any city or country. I usually reply within a day.
          </p>
          <div
            className="cbtns"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', paddingTop: '10px' }}
          >
            <a
              className="btn"
              href={`mailto:${config.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '50px',
                padding: '0 24px',
                borderRadius: '12px',
                background: '#C6F432',
                color: '#0B0D10',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span className="e-full">{config.email}</span>
              <span className="e-short" style={{ display: 'none' }}>
                Email
              </span>
            </a>
            <a
              href={config.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '50px',
                padding: '0 20px',
                borderRadius: '12px',
                border: '1px solid #2A2F3D',
                background: '#0D0F15',
                textDecoration: 'none',
                fontSize: '15px',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 11v6" />
                <path d="M8 7.5v.01" />
                <path d="M12 17v-6" />
                <path d="M12 13.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V17" />
              </svg>
              LinkedIn
            </a>
            <a
              href={config.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '50px',
                padding: '0 20px',
                borderRadius: '12px',
                border: '1px solid #2A2F3D',
                background: '#0D0F15',
                textDecoration: 'none',
                fontSize: '15px',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 19c-4 1.5-4-2-6-2.5" />
                <path d="M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '28px 4px 8px',
            fontSize: '12px',
            color: '#6B7183',
          }}
        >
          <span>© 2026 Minhaj ur Rehman</span>
          <span>Based in Islamabad · open to relocation · tested on every browser I could find</span>
        </div>
      </section>
    </>
  );
}

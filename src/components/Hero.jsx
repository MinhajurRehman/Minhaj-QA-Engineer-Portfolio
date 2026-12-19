import { config } from '../config.js';

// Navigation bar and hero section with the animated box background.
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Hero({ v }) {
  return (
    <>
      <div className="grid-bg fxwrap" style={{ borderBottom: '1px solid #1A1E29' }}>
        <canvas className="fxcv" ref={v.fxHero} aria-hidden="true"></canvas>
        <nav
          style={{
            maxWidth: '1840px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 3vw, 64px)',
            paddingRight: 'clamp(20px, 3vw, 64px)',
            paddingTop: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px 10px 14px',
              border: '1px solid #1E2230',
              borderRadius: '999px',
              background: '#0D0F15',
            }}
          >
            <a
              href="#top"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: '0',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
              }}
            >
              <img
                src={config.avatar}
                alt={config.name}
                style={{ width: '42px', height: '42px', flex: 'none', borderRadius: '50%', objectFit: 'cover' }}
              />
              Minhaj ur Rehman
            </a>
            <div
              className="nav-links"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', fontSize: '14px' }}
            >
              <a href="#process" style={{ textDecoration: 'none', color: '#9AA0B2', padding: '8px 12px' }}>
                Process
              </a>
              <a href="#skills" style={{ textDecoration: 'none', color: '#9AA0B2', padding: '8px 12px' }}>
                Expertise
              </a>
              <a href="#experience" style={{ textDecoration: 'none', color: '#9AA0B2', padding: '8px 12px' }}>
                Experience
              </a>
              <a href="#certs" style={{ textDecoration: 'none', color: '#9AA0B2', padding: '8px 12px' }}>
                Certifications
              </a>
              <a
                href="#contact"
                style={{
                  textDecoration: 'none',
                  color: '#0B0D10',
                  background: '#C6F432',
                  padding: '9px 14px 9px 16px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                }}
              >
                Hire me
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </a>
            </div>
            <button
              type="button"
              className="nav-burger"
              onClick={v.openMenu}
              aria-label="Open menu"
              aria-expanded={v.menuExpanded}
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                border: '1px solid #2A2F3D',
                background: '#11141C',
                color: '#E8EAF0',
                cursor: 'pointer',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
        <section
          id="top"
          style={{
            maxWidth: '1840px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 3vw, 64px)',
            paddingRight: 'clamp(20px, 3vw, 64px)',
            paddingTop: '48px',
            paddingBottom: '40px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(40px, 5vw, 96px)',
            alignItems: 'center',
          }}
        >
          <div
            className="hero-text"
            style={{ flex: '1 1 480px', display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <span
              className="mono rise"
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '7px 14px',
                border: '1px solid #23402A',
                borderRadius: '999px',
                background: '#0E1A12',
                color: '#A8E6B4',
                fontSize: '12px',
              }}
            >
              <span
                className="pulse"
                style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ADE80' }}
              ></span>
              open to onsite & remote QA roles · open to relocation
            </span>
            <h1
              style={{
                margin: '0',
                fontSize: 'clamp(46px, 4.2vw, 84px)',
                lineHeight: '1.02',
                letterSpacing: '-0.035em',
                fontWeight: '700',
                animationDelay: '.12s',
              }}
            >
              <span className="w" style={{ animationDelay: '0.15s' }}>
                I
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.24s' }}>
                break
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.33s' }}>
                things
              </span>
              <br />
              <span className="w" style={{ animationDelay: '0.42s' }}>
                so
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.51s' }}>
                your
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.60s' }}>
                users
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.69s' }}>
                <span style={{ color: '#C6F432' }}>don't.</span>
              </span>
            </h1>
            <p
              style={{
                margin: '0',
                fontSize: 'clamp(15px, 0.95vw, 18px)',
                lineHeight: '1.65',
                color: '#9AA0B2',
                maxWidth: '620px',
                animationDelay: '.24s',
              }}
            >
              <span className="w" style={{ animationDelay: '0.55s' }}>
                QA
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.58s' }}>
                Engineer
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.60s' }}>
                with
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.62s' }}>
                1.5+
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.65s' }}>
                years
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.68s' }}>
                of
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.70s' }}>
                manual
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.73s' }}>
                and
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.75s' }}>
                black-box
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.78s' }}>
                testing
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.80s' }}>
                across
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.83s' }}>
                web,
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.85s' }}>
                mobile
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.88s' }}>
                and
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.90s' }}>
                SaaS
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.93s' }}>
                apps,
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.95s' }}>
                from
              </span>{' '}
              <span className="w" style={{ animationDelay: '0.98s' }}>
                APIs
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.00s' }}>
                and
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.03s' }}>
                load
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.05s' }}>
                tests
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.08s' }}>
                to
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.10s' }}>
                security
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.12s' }}>
                checks
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.15s' }}>
                and
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.18s' }}>
                AI
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.20s' }}>
                chatbots.
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.23s' }}>
                Now
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.25s' }}>
                learning
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.28s' }}>
                test
              </span>{' '}
              <span className="w" style={{ animationDelay: '1.30s' }}>
                automation.
              </span>
            </p>
            <div
              className="rise"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px', animationDelay: '.36s' }}
            >
              <a
                href={config.cv}
                download="Minhaj_Ur_Rehman_CV.pdf"
                className="btn"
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
                Download CV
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
                  <path d="M12 4v11" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 20h14" />
                </svg>
              </a>
              <a
                href="#experience"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  minHeight: '50px',
                  padding: '0 22px',
                  borderRadius: '12px',
                  border: '1px solid #2A2F3D',
                  background: '#0D0F15',
                  textDecoration: 'none',
                  fontWeight: '500',
                  fontSize: '15px',
                }}
              >
                View experience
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
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div
            className="mono rise term"
            style={{
              position: 'relative',
              flex: '1 1 420px',
              border: '1px solid #1E2230',
              borderRadius: '18px',
              background: '#0B0D13',
              overflow: 'hidden',
              fontSize: '13px',
              animationDelay: '.3s',
              boxShadow: '0 30px 80px -40px rgba(198,244,50,.25)',
            }}
          >
            <div className="scan"></div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 18px',
                borderBottom: '1px solid #1A1E29',
              }}
            >
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#3A3F4D' }}></span>
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#3A3F4D' }}></span>
              <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#3A3F4D' }}></span>
              <span style={{ marginLeft: '10px', color: '#6B7183' }}>qa-run --suite all</span>
            </div>
            <div style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '0.70s' }}
              >
                <span style={{ color: '#4ADE80' }}>✓</span>
                <span style={{ width: '130px', flex: 'none' }}>functional</span>
                <span style={{ flex: '1', color: '#6B7183' }}>smoke · sanity · regression</span>
                <span style={{ color: '#4ADE80' }}>PASS</span>
              </div>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '1.05s' }}
              >
                <span style={{ color: '#4ADE80' }}>✓</span>
                <span style={{ width: '130px', flex: 'none' }}>api</span>
                <span style={{ flex: '1', color: '#6B7183' }}>200+ apis · postman · curl</span>
                <span style={{ color: '#4ADE80' }}>PASS</span>
              </div>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '1.40s' }}
              >
                <span style={{ color: '#4ADE80' }}>✓</span>
                <span style={{ width: '130px', flex: 'none' }}>load_stress</span>
                <span style={{ flex: '1', color: '#6B7183' }}>k6 · jmeter</span>
                <span style={{ color: '#4ADE80' }}>PASS</span>
              </div>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '1.75s' }}
              >
                <span style={{ color: '#4ADE80' }}>✓</span>
                <span style={{ width: '130px', flex: 'none' }}>security</span>
                <span style={{ flex: '1', color: '#6B7183' }}>sqli · brute-force · access</span>
                <span style={{ color: '#4ADE80' }}>PASS</span>
              </div>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '2.10s' }}
              >
                <span style={{ color: '#4ADE80' }}>✓</span>
                <span style={{ width: '130px', flex: 'none' }}>ai_chatbots</span>
                <span style={{ flex: '1', color: '#6B7183' }}>assistants · chat flows</span>
                <span style={{ color: '#4ADE80' }}>PASS</span>
              </div>
              <div
                className="rise"
                style={{ display: 'flex', gap: '12px', alignItems: 'baseline', animationDelay: '2.45s' }}
              >
                <span className="spin" style={{ color: '#C6F432' }}>
                  ◐
                </span>
                <span style={{ width: '130px', flex: 'none' }}>automation</span>
                <span style={{ flex: '1', color: '#6B7183' }}>learning now</span>
                <span className="blink" style={{ color: '#C6F432' }}>
                  RUNNING
                </span>
              </div>
            </div>
            <div style={{ height: '3px', background: '#151922' }}>
              <div className="bar" style={{ height: '100%', width: '84%', background: '#C6F432' }}></div>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '14px 18px',
                borderTop: '1px solid #1A1E29',
                color: '#6B7183',
              }}
            >
              <span>
                <span style={{ color: '#4ADE80' }}>5 passed</span> ·{' '}
                <span style={{ color: '#C6F432' }}>1 in progress</span>
              </span>
              <span>exit 0</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

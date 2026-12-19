import { config } from '../config.js';

// Full-screen menu for tablet and mobile (opened by the three-line button).
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function MobileMenu({ v }) {
  return (
    <>
      {v.menuOpen && (
        <>
          <div
            className="drawer"
            style={{
              position: 'absolute',
              top: '0',
              left: '0',
              right: '0',
              zIndex: '60',
              minHeight: '100vh',
              background: '#07080C',
              padding: '20px 22px 32px',
              boxSizing: 'border-box',
              animation: 'rise .35s ease both',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={v.closeMenu}
                aria-label="Close menu"
                style={{
                  display: 'inline-flex',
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
                  <path d="M6 6l12 12" />
                  <path d="M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '8px 0 22px',
              }}
            >
              <img
                src={config.avatar}
                alt="Minhaj ur Rehman"
                style={{ width: '112px', height: '112px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '26px',
                  fontWeight: '600',
                  marginTop: '16px',
                }}
              >
                Minhaj ur Rehman
              </div>
              <div style={{ fontSize: '16px', color: '#C6F432', fontWeight: '500', marginTop: '14px' }}>
                Software QA Engineer
              </div>
              <div
                className="mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '10px',
                  fontSize: '12px',
                  color: '#A8E6B4',
                }}
              >
                <span
                  className="pulse"
                  style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ADE80' }}
                ></span>
                Open to QA roles · Onsite and Remote · Open to relocation
              </div>
            </div>
            <div style={{ height: '1px', background: '#23283A', margin: '0 0 6px' }}></div>
            <nav aria-label="Mobile" style={{ display: 'flex', flexDirection: 'column' }}>
              <a
                href="#process"
                onClick={v.closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 6px',
                  borderBottom: '1px solid #161A24',
                  textDecoration: 'none',
                  fontSize: '17px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#11141C',
                    color: '#C6F432',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" />
                    <path d="M4 3v5h5" />
                    <path d="M4 13a8 8 0 0 0 14.5 4.5L20 16" />
                    <path d="M20 21v-5h-5" />
                  </svg>
                </span>
                Process
              </a>
              <a
                href="#skills"
                onClick={v.closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 6px',
                  borderBottom: '1px solid #161A24',
                  textDecoration: 'none',
                  fontSize: '17px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#11141C',
                    color: '#C6F432',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 11l3 3 8-8" />
                    <path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </span>
                Expertise
              </a>
              <a
                href="#experience"
                onClick={v.closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 6px',
                  borderBottom: '1px solid #161A24',
                  textDecoration: 'none',
                  fontSize: '17px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#11141C',
                    color: '#C6F432',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </span>
                Experience
              </a>
              <a
                href="#certs"
                onClick={v.closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 6px',
                  borderBottom: '1px solid #161A24',
                  textDecoration: 'none',
                  fontSize: '17px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#11141C',
                    color: '#C6F432',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                  </svg>
                </span>
                Certifications
              </a>
              <a
                href="#contact"
                onClick={v.closeMenu}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 6px',
                  borderBottom: '1px solid #161A24',
                  textDecoration: 'none',
                  fontSize: '17px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: '#11141C',
                    color: '#C6F432',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                Contact
              </a>
            </nav>
            <a
              href="#contact"
              onClick={v.closeMenu}
              style={{
                marginTop: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                minHeight: '52px',
                borderRadius: '14px',
                background: '#C6F432',
                color: '#0B0D10',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '16px',
              }}
            >
              Hire me
              <svg
                width="18"
                height="18"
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
        </>
      )}
    </>
  );
}

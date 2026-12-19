// What I do: testing types (cards on desktop, tags on mobile).
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Skills({ v }) {
  return (
    <>
      <section id="skills" style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div className="reveal">
            <div className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
              02 / expertise
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 'clamp(32px, 2.4vw, 46px)', letterSpacing: '-0.02em' }}>
              <span className="wv" style={{ animationRange: 'entry 0% entry 35%' }}>
                What
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 7% entry 42%' }}>
                I
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 14% entry 49%' }}>
                do
              </span>
            </h2>
          </div>
          <p
            style={{
              margin: '0',
              maxWidth: '520px',
              fontSize: 'clamp(15px, 0.9vw, 17px)',
              lineHeight: '1.6',
              color: '#9AA0B2',
            }}
          >
            Every kind of testing a release needs, from the first smoke check to client sign-off.
          </p>
        </div>
        <div className="m-only">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Smoke
              testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Sanity
              testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>
              Regression testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>
              Functional and black-box
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>
              End-to-end testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>
              Exploratory testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Bug
              reporting and retesting
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>QA
              documentation
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>API
              testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Load and
              stress testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Security
              testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>AI and
              chatbot testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>
              Cross-browser and device
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>Mobile
              app testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>UI/UX
              testing
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 12px',
                border: '1px solid #1E2230',
                borderRadius: '999px',
                background: '#0D0F15',
                fontSize: '13.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C6F432' }}></span>UAT and
              acceptance
            </span>
          </div>
        </div>
        <div
          className="d-only"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(max(230px, calc((100% - 30px) / 4)), 1fr))',
            gap: '10px',
          }}
        >
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3c3 3 4 6 3 10H9C8 9 9 6 12 3z" />
                <path d="M9 13l-3 3v3l3-2" />
                <path d="M15 13l3 3v3l-3-2" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Smoke testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Quick check that every new build is stable enough to test.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
                <path d="m8.5 11 2 2 3.5-4" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Sanity testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Focused checks after each fix or small change.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Regression testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Every release cycle, so new code never breaks old flows.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Functional and black-box</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Features tested against requirements and user stories.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#10192B',
                color: '#93C5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="5" cy="12" r="2.5" />
                <circle cx="19" cy="12" r="2.5" />
                <path d="M7.5 12h9" />
                <path d="m13 9 3 3-3 3" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>End-to-end testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Full journeys across 4–5 user roles and 15+ modules.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#10192B',
                color: '#93C5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m15.5 8.5-2 5-5 2 2-5z" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Exploratory testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Unscripted sessions to find the bugs scripts miss.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#10192B',
                color: '#93C5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="7" y="7" width="10" height="13" rx="5" />
                <path d="M9 7a3 3 0 0 1 6 0" />
                <path d="M3 12h4" />
                <path d="M17 12h4" />
                <path d="M4 18l3-2" />
                <path d="M20 18l-3-2" />
                <path d="M12 11v9" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Bug reporting and retesting</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Clear, reproducible reports tracked through the full defect life cycle.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#10192B',
                color: '#93C5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <path d="M14 3v6h6" />
                <path d="M8 13h8" />
                <path d="M8 17h5" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>QA documentation</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                SRS, acceptance criteria, test plans and a full system QA audit.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#2A1A10',
                color: '#FDBA74',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 9l-4 3 4 3" />
                <path d="M16 9l4 3-4 3" />
                <path d="M13.5 6l-3 12" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>API testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                200+ APIs tested with Postman and Curl, including token auth.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#2A1A10',
                color: '#FDBA74',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 14l4-4" />
                <path d="M3.3 19a10 10 0 1 1 17.4 0" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Load and stress testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Performance under pressure with K6 and JMeter.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#2A1A10',
                color: '#FDBA74',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                <path d="M9.5 12l2 2 3.5-4" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Security testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                SQL injection, brute-force, broken access control, data exposure.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#2A1A10',
                color: '#FDBA74',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5h16v11H9l-5 4z" />
                <path d="M9 10h.01" />
                <path d="M12 10h.01" />
                <path d="M15 10h.01" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>AI and chatbot testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                AI assistants and chatbots checked for accuracy and flow.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1D1530',
                color: '#C4B5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="14" height="11" rx="1.5" />
                <rect x="17" y="8" width="5" height="11" rx="1" />
                <path d="M6 19h7" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Cross-browser and device</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Desktop and mobile browsers on BrowserStack.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1D1530',
                color: '#C4B5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="2" width="12" height="20" rx="2.5" />
                <path d="M11 18h2" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>Mobile app testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Web and mobile apps across real screen sizes.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '14px',
              background: '#0D0F15',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1D1530',
                color: '#C4B5FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 14.5c1 1.2 2.1 1.8 3.5 1.8s2.5-.6 3.5-1.8" />
                <path d="M9 9.5h.01" />
                <path d="M15 9.5h.01" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>UI/UX testing</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Layouts, responsiveness and flows that make sense.
              </p>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              border: '1px solid #2F3B12',
              borderRadius: '14px',
              background: '#0F1309',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                flex: 'none',
                borderRadius: '9px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                <path d="M16 11l2 2 4-4" />
              </svg>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
              <h3 style={{ margin: '0', fontSize: '15px' }}>UAT and acceptance</h3>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.45', color: '#9AA0B2' }}>
                Acceptance criteria verified with clients before release.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

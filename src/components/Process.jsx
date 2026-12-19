// How I work: seven steps (hover to expand on desktop, a list on mobile).
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Process({ v }) {
  return (
    <>
      <section id="process" style={{ padding: '44px 0 24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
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
              01 / process
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 'clamp(32px, 2.4vw, 46px)', letterSpacing: '-0.02em' }}>
              <span className="wv" style={{ animationRange: 'entry 0% entry 35%' }}>
                How
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 7% entry 42%' }}>
                I
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 14% entry 49%' }}>
                work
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
            A seven-step loop I run every sprint, from the first audit to final sign-off, so quality is built in, not
            bolted on.
          </p>
        </div>
        <div
          className="d-only"
          aria-hidden="true"
          style={{ position: 'relative', height: '2px', background: '#1E2230', margin: '6px 0' }}
        >
          <div className="dot"></div>
        </div>
        <ol
          className="m-only"
          style={{ listStyle: 'none', margin: '0', padding: '0 0 0 4px', borderLeft: '1px solid #23283A' }}
        >
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                01
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Audit</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Review the system, SRS and user stories end to end, and flag gaps before development starts.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                02
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Document</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Acceptance criteria, test plans and cases, with the SRS kept as one source of truth for everyone.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                03
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Align</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Walk developers, designers and management through flows, edge cases and calculations, and get the logic
              approved first.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                04
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Test</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Smoke, functional, API, load and security testing on every build, for every role.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                05
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Report</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Reproducible bugs with steps, evidence and Loom recordings, ranked by business impact.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#11141C',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                06
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Enhance</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Enhancements and change requests that lift usability, productivity and product value.
            </p>
          </li>
          <li style={{ position: 'relative', padding: '0 0 18px 22px' }}>
            <span
              style={{
                position: 'absolute',
                left: '-9px',
                top: '1px',
                width: '17px',
                height: '17px',
                borderRadius: '50%',
                background: '#C6F432',
                border: '1px solid #3A4A14',
              }}
            ></span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                07
              </span>
              <span style={{ fontWeight: '600', fontSize: '16px' }}>Verify</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '14px', lineHeight: '1.6', color: '#9AA0B2' }}>
              Retest, regression and a final check across the product before sign-off.
            </p>
          </li>
        </ol>
        <div className="steps d-only">
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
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
                </svg>
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                01
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Audit</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Review the system, SRS and user stories end to end, and flag gaps before development starts.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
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
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                02
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Document</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Acceptance criteria, test plans and cases, with the SRS kept as one source of truth for everyone.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 5h16v11H9l-5 4z" />
                  <path d="M9 10h7" />
                </svg>
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                03
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Align</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Walk developers, designers and management through flows, edge cases and calculations, and get the logic
                approved first.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
                  <path d="M7.5 15h9" />
                </svg>
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                04
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Test</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Smoke, functional, API, load and security testing on every build, for every role.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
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
                  <path d="M12 11v9" />
                </svg>
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                05
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Report</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Reproducible bugs with steps, evidence and Loom recordings, ranked by business impact.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #1E2230',
              borderRadius: '16px',
              background: '#0D0F15',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18h6" />
                  <path d="M10 21h4" />
                  <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
                </svg>
              </span>
              <span className="mono" style={{ fontSize: '12px', color: '#4A5063' }}>
                06
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Enhance</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Enhancements and change requests that lift usability, productivity and product value.
              </p>
            </div>
          </div>
          <div
            className="step reveal"
            tabIndex="0"
            style={{
              border: '1px solid #3A4A14',
              borderRadius: '16px',
              background: '#0F1309',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  flex: 'none',
                  borderRadius: '10px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="19"
                  height="19"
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
              <span className="mono" style={{ fontSize: '12px', color: '#C6F432' }}>
                07
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: '0', fontSize: '18px', whiteSpace: 'nowrap' }}>Verify</h3>
              <p
                className="desc"
                style={{ margin: '0', fontSize: '14px', lineHeight: '1.55', color: '#9AA0B2', minWidth: '220px' }}
              >
                Retest, regression and a final check across the product before sign-off.
              </p>
            </div>
          </div>
        </div>
        <div
          className="mono"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#6B7183' }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C6F432"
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
          hover a step for details · repeats every sprint, findings from 07 feed the next audit
        </div>
      </section>
    </>
  );
}

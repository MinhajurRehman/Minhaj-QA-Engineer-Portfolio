// What I have worked on: tabs and sub-tabs on desktop, cards with popups on mobile.
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Experience({ v }) {
  return (
    <>
      <section
        id="experience"
        style={{ position: 'relative', padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '22px' }}
      >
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
              04 / experience
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 'clamp(32px, 2.4vw, 46px)', letterSpacing: '-0.02em' }}>
              <span className="wv" style={{ animationRange: 'entry 0% entry 35%' }}>
                What
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 7% entry 42%' }}>
                I've
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 14% entry 49%' }}>
                worked
              </span>{' '}
              <span className="wv" style={{ animationRange: 'entry 21% entry 56%' }}>
                on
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
            SaaS products, retail systems, AI and client work: different teams, same standard of quality.
          </p>
        </div>
        <div className="m-only">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
            <button
              type="button"
              onClick={v.openP}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '18px 16px',
                borderRadius: '16px',
                border: '1px solid #1E2230',
                background: '#0D0F15',
                color: '#E8EAF0',
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span
                className="mono"
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  fontSize: '9.5px',
                  padding: '3px 6px',
                  borderRadius: '999px',
                  background: '#1B2410',
                  color: '#C6F432',
                }}
              >
                NOW
              </span>
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                  <path d="m3 8 9 5 9-5" />
                  <path d="M12 13v8" />
                </svg>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Product-based</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  saas · pos · ai · erp
                </span>
              </span>
              <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                view details →
              </span>
            </button>
            <button
              type="button"
              onClick={v.openJ}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '18px 16px',
                borderRadius: '16px',
                border: '1px solid #1E2230',
                background: '#0D0F15',
                color: '#E8EAF0',
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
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
                  <path d="M3 13h18" />
                </svg>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Project-based</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  client systems
                </span>
              </span>
              <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                view details →
              </span>
            </button>
            <button
              type="button"
              onClick={v.openF}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '18px 16px',
                borderRadius: '16px',
                border: '1px solid #1E2230',
                background: '#0D0F15',
                color: '#E8EAF0',
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18" />
                  <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
                </svg>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Freelancing</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  fiverr · upwork
                </span>
              </span>
              <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                view details →
              </span>
            </button>
            <button
              type="button"
              onClick={v.openE}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '18px 16px',
                borderRadius: '16px',
                border: '1px solid #1E2230',
                background: '#0D0F15',
                color: '#E8EAF0',
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  background: '#1B2410',
                  color: '#C6F432',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9l10-5 10 5-10 5-10-5z" />
                  <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
                </svg>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Education</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  software engineering
                </span>
              </span>
              <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                view details →
              </span>
            </button>
          </div>
        </div>
        <div className="d-only" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div
            role="tablist"
            aria-label="Experience type"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '8px',
              padding: '8px',
              border: '1px solid #1E2230',
              borderRadius: '18px',
              background: '#0B0D13',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={v.tP.sel}
              onClick={v.tP.pick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                minHeight: '64px',
                padding: '12px 16px',
                borderRadius: '13px',
                border: `1px solid ${v.tP.bd}`,
                background: v.tP.bg,
                color: v.tP.fg,
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background .2s, border-color .2s',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  flex: 'none',
                  borderRadius: '11px',
                  background: v.tP.ibg,
                  color: v.tP.ic,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                  <path d="m3 8 9 5 9-5" />
                  <path d="M12 13v8" />
                </svg>
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Product-based</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  saas · pos · ai · erp
                </span>
              </span>
              <span
                className="mono"
                style={{
                  fontSize: '10px',
                  padding: '3px 7px',
                  borderRadius: '999px',
                  background: '#1B2410',
                  color: '#C6F432',
                }}
              >
                NOW
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={v.tJ.sel}
              onClick={v.tJ.pick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                minHeight: '64px',
                padding: '12px 16px',
                borderRadius: '13px',
                border: `1px solid ${v.tJ.bd}`,
                background: v.tJ.bg,
                color: v.tJ.fg,
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background .2s, border-color .2s',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  flex: 'none',
                  borderRadius: '11px',
                  background: v.tJ.ibg,
                  color: v.tJ.ic,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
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
                  <path d="M3 13h18" />
                </svg>
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Project-based</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  client systems
                </span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={v.tF.sel}
              onClick={v.tF.pick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                minHeight: '64px',
                padding: '12px 16px',
                borderRadius: '13px',
                border: `1px solid ${v.tF.bd}`,
                background: v.tF.bg,
                color: v.tF.fg,
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background .2s, border-color .2s',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  flex: 'none',
                  borderRadius: '11px',
                  background: v.tF.ibg,
                  color: v.tF.ic,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18" />
                  <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
                </svg>
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Freelancing</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  fiverr · upwork
                </span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={v.tE.sel}
              onClick={v.tE.pick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                minHeight: '64px',
                padding: '12px 16px',
                borderRadius: '13px',
                border: `1px solid ${v.tE.bd}`,
                background: v.tE.bg,
                color: v.tE.fg,
                font: '500 15px Inter, system-ui, sans-serif',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background .2s, border-color .2s',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  flex: 'none',
                  borderRadius: '11px',
                  background: v.tE.ibg,
                  color: v.tE.ic,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9l10-5 10 5-10 5-10-5z" />
                  <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
                </svg>
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>Education</span>
                <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                  comsats · software eng.
                </span>
              </span>
            </button>
          </div>
          {v.showProduct && (
            <>
              <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'stretch' }}>
                  <div
                    style={{
                      flex: '1 1 260px',
                      height: '520px',
                      boxSizing: 'border-box',
                      overflowY: 'auto',
                      border: '1px solid #1E2230',
                      borderRadius: '18px',
                      background: '#0D0F15',
                      padding: '10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '11px', color: '#6B7183', padding: '8px 8px 4px' }}>
                      products and work areas
                    </div>
                    <button
                      type="button"
                      onClick={v.subHr.pick}
                      aria-pressed={v.subHr.sel}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: `1px solid ${v.subHr.bd}`,
                        background: v.subHr.bg,
                        color: v.subHr.fg,
                        font: '500 15px Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background .2s, border-color .2s',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          flex: 'none',
                          borderRadius: '9px',
                          background: v.subHr.ibg,
                          color: v.subHr.ic,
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
                          <circle cx="9" cy="8" r="3.5" />
                          <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                          <path d="M17 4a3.5 3.5 0 0 1 0 7" />
                          <path d="M21.5 20c-.4-2-1.4-3.6-3-4.6" />
                        </svg>
                      </span>
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <span>HR and PM SaaS</span>
                        <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                          18+ modules · multi-tenant
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={v.subPos.pick}
                      aria-pressed={v.subPos.sel}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: `1px solid ${v.subPos.bd}`,
                        background: v.subPos.bg,
                        color: v.subPos.fg,
                        font: '500 15px Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background .2s, border-color .2s',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          flex: 'none',
                          borderRadius: '9px',
                          background: v.subPos.ibg,
                          color: v.subPos.ic,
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
                          <circle cx="9" cy="20" r="1.5" />
                          <circle cx="18" cy="20" r="1.5" />
                          <path d="M3 4h2l2.5 11h11L21 7H6" />
                        </svg>
                      </span>
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <span>Retail POS MVP</span>
                        <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                          desktop + web · sync
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={v.subAi.pick}
                      aria-pressed={v.subAi.sel}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: `1px solid ${v.subAi.bd}`,
                        background: v.subAi.bg,
                        color: v.subAi.fg,
                        font: '500 15px Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background .2s, border-color .2s',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          flex: 'none',
                          borderRadius: '9px',
                          background: v.subAi.ibg,
                          color: v.subAi.ic,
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
                          <path d="M12 3v4" />
                          <path d="M12 17v4" />
                          <path d="M3 12h4" />
                          <path d="M17 12h4" />
                          <path d="m6 6 2.5 2.5" />
                          <path d="m15.5 15.5 2.5 2.5" />
                          <path d="m6 18 2.5-2.5" />
                          <path d="m15.5 8.5 2.5-2.5" />
                        </svg>
                      </span>
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <span>AI assistants and agents</span>
                        <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                          model fit · subscriptions
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={v.subErp.pick}
                      aria-pressed={v.subErp.sel}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: `1px solid ${v.subErp.bd}`,
                        background: v.subErp.bg,
                        color: v.subErp.fg,
                        font: '500 15px Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background .2s, border-color .2s',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          flex: 'none',
                          borderRadius: '9px',
                          background: v.subErp.ibg,
                          color: v.subErp.ic,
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
                          <path d="m12 3 9 5-9 5-9-5z" />
                          <path d="m3 13 9 5 9-5" />
                        </svg>
                      </span>
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <span>ERP research</span>
                        <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                          gap analysis · flows
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={v.subSec.pick}
                      aria-pressed={v.subSec.sel}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: `1px solid ${v.subSec.bd}`,
                        background: v.subSec.bg,
                        color: v.subSec.fg,
                        font: '500 15px Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background .2s, border-color .2s',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          flex: 'none',
                          borderRadius: '9px',
                          background: v.subSec.ibg,
                          color: v.subSec.ic,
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
                          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                          <path d="M9.5 12l2 2 3.5-4" />
                        </svg>
                      </span>
                      <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <span>Security reviews</span>
                        <span className="mono" style={{ fontSize: '11px', color: '#6B7183', fontWeight: '400' }}>
                          websites · AI-assisted
                        </span>
                      </span>
                    </button>
                  </div>
                  <div
                    className="pane"
                    style={{
                      flex: '3 1 520px',
                      minWidth: '0',
                      height: '520px',
                      boxSizing: 'border-box',
                      overflowY: 'auto',
                      border: '1px solid #1E2230',
                      borderRadius: '18px',
                      background: '#0D0F15',
                      padding: '28px',
                    }}
                  >
                    {v.showHr && (
                      <>
                        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                              SAAS PLATFORM
                            </span>
                            <h3 style={{ margin: '0', fontSize: '24px', letterSpacing: '-0.01em' }}>
                              HR and Project Management SaaS
                            </h3>
                            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#9AA0B2' }}>
                              A multi-tenant HR and project management tool used by several organizations at once. I
                              tested and shaped logic across 18+ modules.
                            </p>
                          </div>
                          <div
                            className="mono"
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              fontSize: '12px',
                              color: '#C9CDD8',
                            }}
                          >
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              18+ modules
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              multi-tenant
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              payroll logic
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              package design
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              jira
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              testrail
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M9 3h6" />
                                  <path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
                                  <path d="M7.5 15h9" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Payroll and calculations</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Tested attendance, payroll, bonus and increment calculations end to end, analysed the
                                formulas behind them, and got every issue found fixed with the developers.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <circle cx="9" cy="8" r="3.5" />
                                  <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                                  <path d="M17 4a3.5 3.5 0 0 1 0 7" />
                                  <path d="M21.5 20c-.4-2-1.4-3.6-3-4.6" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Multi-tenant identity</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                One employee can work for two companies on the same product, so emails and IDs can
                                clash. I proposed IDs built from the organization’s first three letters plus the
                                employee number, with employee ID required when emails match.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                                  <path d="M9.5 12l2 2 3.5-4" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Admins and password reset</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Organization admins aren’t employees, so they get their own unique ID by email, and the
                                forgot-password flow asks for both ID and email to keep accounts separate.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="m12 3 9 5-9 5-9-5z" />
                                  <path d="m3 13 9 5 9-5" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Packages, roles and screens</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Each company buys a different package. I mapped which roles and screens fit each one,
                                kept dependent screens together and removed discrepancies so every package works on its
                                own.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M4 5h16v11H9l-5 4z" />
                                  <path d="M9 10h7" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Support and change requests</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Designed light customer-support and change-request flows, so complaints become useful
                                input and clients find the product easier to use.
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {v.showPos && (
                      <>
                        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                              MVP · RETAIL
                            </span>
                            <h3 style={{ margin: '0', fontSize: '24px', letterSpacing: '-0.01em' }}>
                              Retail POS: desktop and web
                            </h3>
                            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#9AA0B2' }}>
                              A point-of-sale MVP for cashiers, branch managers and marts, with an offline desktop app
                              and an online web app.
                            </p>
                          </div>
                          <div
                            className="mono"
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              fontSize: '12px',
                              color: '#C9CDD8',
                            }}
                          >
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              offline desktop
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              online web
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              sync
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              invoices
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              refunds
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              reports
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <circle cx="9" cy="20" r="1.5" />
                                  <circle cx="18" cy="20" r="1.5" />
                                  <path d="M3 4h2l2.5 11h11L21 7H6" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Sales, invoices and refunds</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Tested product sales, IDs and invoices: storing, searching, and adding exchange and
                                refund entries in the right place so they can be found without errors.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="m12 3 9 5-9 5-9-5z" />
                                  <path d="m3 13 9 5 9-5" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Offline-to-online sync</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                When the desktop app syncs to the web, IDs can differ but entries must not. I verified
                                the whole flow on an invoice basis so every record lands correctly.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                                  <path d="m3 8 9 5 9-5" />
                                  <path d="M12 13v8" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>
                                  Products, variants and roles
                                </span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Multiple product entries, adding and deleting variants, and what each role (cashier,
                                branch manager, mart) should be able to do.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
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
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Dashboards and reports</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Defined how dashboards and reports should look and add up for each role.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M4 5h16v11H9l-5 4z" />
                                  <path d="M9 10h7" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Analysis and approvals</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Shared calculations and flows with developers and managers for approval before work
                                started, and assessed the product’s market value now and after the changes.
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {v.showAi && (
                      <>
                        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                              AI · STRATEGY
                            </span>
                            <h3 style={{ margin: '0', fontSize: '24px', letterSpacing: '-0.01em' }}>
                              AI assistants and agents
                            </h3>
                            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#9AA0B2' }}>
                              Testing AI tools to decide which one belongs where in the product, and how AI can be sold
                              on its own.
                            </p>
                          </div>
                          <div
                            className="mono"
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              fontSize: '12px',
                              color: '#C9CDD8',
                            }}
                          >
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              ai evaluation
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              assistants
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              agents
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              subscriptions
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <circle cx="11" cy="11" r="7" />
                                  <path d="m20 20-4-4" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Which AI for which job</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Tested different AI tools to find which is best for each task, where an assistant fits
                                and where a model fits, and which role should get each one.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 3v4" />
                                  <path d="M12 17v4" />
                                  <path d="M3 12h4" />
                                  <path d="M17 12h4" />
                                  <path d="m6 6 2.5 2.5" />
                                  <path d="m15.5 15.5 2.5 2.5" />
                                  <path d="m6 18 2.5-2.5" />
                                  <path d="m15.5 8.5 2.5-2.5" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>AI agents as a product</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Designed AI agents that clients can subscribe to on their own, without buying the full
                                platform.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M9 11l3 3 8-8" />
                                  <path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Implementation review</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Reviewed the AI designs and how to implement them correctly before development.
                              </p>
                            </div>
                            <div
                                style={{
                                  border: '1px solid #1E2230',
                                  borderRadius: '14px',
                                  background: '#0B0D13',
                                  padding: '18px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '8px',
                                }}
                              >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <svg
                                      width="16"
                                      height="16"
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
                                    <span style={{ fontWeight: '600', fontSize: '15px' }}>AI regression test cases</span>
                                  </div>
                                  <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                    Built a repeatable test set for the AI assistant covering unsupported claims (hallucinations), failed
                                    retrieval and unauthorized tool calls, each with an expected outcome, so every prompt or model change
                                    can be re-checked for regressions.
                                  </p>
                              </div>
                          </div>
                        </div>
                      </>
                    )}
                    {v.showErp && (
                      <>
                        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                              RESEARCH · ERP
                            </span>
                            <h3 style={{ margin: '0', fontSize: '24px', letterSpacing: '-0.01em' }}>
                              ERP systems analysis
                            </h3>
                            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#9AA0B2' }}>
                              Exploring existing ERP systems to see what they do well, what they miss, and where our
                              product can do better.
                            </p>
                          </div>
                          <div
                            className="mono"
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              fontSize: '12px',
                              color: '#C9CDD8',
                            }}
                          >
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              gap analysis
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              user stories
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              flows
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              solutions
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <circle cx="11" cy="11" r="7" />
                                  <path d="m20 20-4-4" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Gap analysis</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Documented what each ERP system has and what it lacks.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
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
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Flows and user stories</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Wrote complete flows and user stories with clear suggestions.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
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
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Break, impact, fix</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Showed where things break, the impact on users and the business, the fix, and how much
                                better the system gets afterwards.
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {v.showSec && (
                      <>
                        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                              SECURITY
                            </span>
                            <h3 style={{ margin: '0', fontSize: '24px', letterSpacing: '-0.01em' }}>
                              Website security reviews
                            </h3>
                            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#9AA0B2' }}>
                              Security testing on live websites, using AI to speed up the review and focus on what
                              matters most.
                            </p>
                          </div>
                          <div
                            className="mono"
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              fontSize: '12px',
                              color: '#C9CDD8',
                            }}
                          >
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              sql injection
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              brute-force
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              access control
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              data exposure
                            </span>
                            <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                              ai-assisted
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                                  <path d="M9.5 12l2 2 3.5-4" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>Security testing</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Tested websites for common vulnerabilities, from injection and brute-force to broken
                                access control and sensitive data exposure.
                              </p>
                            </div>
                            <div
                              style={{
                                border: '1px solid #1E2230',
                                borderRadius: '14px',
                                background: '#0B0D13',
                                padding: '18px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#C6F432"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 3v4" />
                                  <path d="M12 17v4" />
                                  <path d="M3 12h4" />
                                  <path d="M17 12h4" />
                                  <path d="m6 6 2.5 2.5" />
                                  <path d="m15.5 15.5 2.5 2.5" />
                                  <path d="m6 18 2.5-2.5" />
                                  <path d="m15.5 8.5 2.5-2.5" />
                                </svg>
                                <span style={{ fontWeight: '600', fontSize: '15px' }}>AI-assisted review</span>
                              </div>
                              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.65', color: '#B5BAC8' }}>
                                Used AI to analyse websites, list the security issues and likely attacks, and rank what
                                to close first.
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {v.showProject && (
            <>
              <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    border: '1px solid #1E2230',
                    borderRadius: '18px',
                    background: '#0D0F15',
                    padding: '28px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '16px 40px',
                  }}
                >
                  <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                      CLIENT SYSTEMS
                    </span>
                    <h3 style={{ margin: '0', fontSize: '22px' }}>Software systems for clients</h3>
                    <div style={{ fontSize: '14px', color: '#9AA0B2' }}>
                      Requirement-driven testing, start to release.
                    </div>
                  </div>
                  <ul
                    style={{
                      flex: '2 1 420px',
                      margin: '0',
                      paddingLeft: '18px',
                      fontSize: '15px',
                      lineHeight: '1.75',
                      color: '#C9CDD8',
                    }}
                  >
                    <li>
                      Systematic manual and black-box testing on 2 software systems, with clear, reproducible bug
                      reports.
                    </li>
                    <li>
                      Designed and ran structured test cases and scenarios from functional requirements and user
                      stories.
                    </li>
                    <li>
                      Regression after every fix cycle, reproducing issues step by step with developers before release.
                    </li>
                    <li>
                      UI/UX and cross-browser and device checks, with logs and re-test results kept in Jira and Trello.
                    </li>
                  </ul>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}
                >
                  <div
                    style={{
                      border: '1px solid #1E2230',
                      borderRadius: '16px',
                      background: '#0D0F15',
                      padding: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '11px', color: '#93C5FD' }}>
                      SCOPE
                    </span>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', fontWeight: '600' }}>
                      2
                    </div>
                    <div style={{ fontSize: '14px', color: '#9AA0B2' }}>software systems tested end to end</div>
                  </div>
                  <div
                    style={{
                      border: '1px solid #1E2230',
                      borderRadius: '16px',
                      background: '#0D0F15',
                      padding: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '11px', color: '#FDBA74' }}>
                      METHOD
                    </span>
                    <div style={{ lineHeight: '1.4', fontWeight: '500', fontSize: '16px' }}>
                      Black-box, story-driven
                    </div>
                    <div style={{ marginTop: '6px', fontSize: '14px', color: '#9AA0B2' }}>
                      Test cases written from requirements and user stories
                    </div>
                  </div>
                  <div
                    style={{
                      border: '1px solid #1E2230',
                      borderRadius: '16px',
                      background: '#0D0F15',
                      padding: '22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '11px', color: '#C4B5FD' }}>
                      TRACKING
                    </span>
                    <div style={{ lineHeight: '1.4', fontWeight: '500', fontSize: '16px' }}>Jira and Trello</div>
                    <div style={{ marginTop: '6px', fontSize: '14px', color: '#9AA0B2' }}>
                      Defects, test logs and re-test results
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          {v.showFreelance && (
            <>
              <div className="panel" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <div
                  style={{
                    flex: '1 1 300px',
                    border: '1px solid #1E2230',
                    borderRadius: '18px',
                    background: '#0D0F15',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <span className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                    CLIENT WEB PROJECTS
                  </span>
                  <h3 style={{ margin: '0', fontSize: '22px' }}>Websites and online stores</h3>
                  <div style={{ fontSize: '14px', color: '#9AA0B2' }}>
                    QA and web support for international clients.
                  </div>
                  <div
                    style={{
                      paddingTop: '12px',
                      borderTop: '1px solid #1A1E29',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <span className="mono" style={{ fontSize: '11px', color: '#6B7183' }}>
                      PLATFORMS TESTED
                    </span>
                    <div
                      className="mono"
                      style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px', color: '#C9CDD8' }}
                    >
                      <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                        shopify
                      </span>
                      <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                        wix
                      </span>
                      <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                        squarespace
                      </span>
                      <span style={{ padding: '5px 10px', border: '1px solid #2A2F3D', borderRadius: '999px' }}>
                        custom web
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    flex: '2 1 460px',
                    border: '1px solid #1E2230',
                    borderRadius: '18px',
                    background: '#0D0F15',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                    what clients hired me for
                  </div>
                  <ul
                    style={{ margin: '0', paddingLeft: '18px', fontSize: '15px', lineHeight: '1.75', color: '#C9CDD8' }}
                  >
                    <li>
                      Manual and black-box testing of client web projects, catching UI and functional issues before
                      delivery.
                    </li>
                    <li>Bug reports with step-by-step reproduction, verified directly with clients after each fix.</li>
                    <li>
                      Websites and e-commerce stores checked for function, usability and responsiveness across browsers
                      and devices.
                    </li>
                    <li>Several client projects at once, with clear priorities and on-time status updates.</li>
                  </ul>
                </div>
              </div>
            </>
          )}
          {v.showEducation && (
            <>
              <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}
                >
                  <div
                    style={{
                      border: '1px solid #1E2230',
                      borderRadius: '18px',
                      background: '#0D0F15',
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: '#10192B',
                        color: '#93C5FD',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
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
                        <path d="M2 9l10-5 10 5-10 5-10-5z" />
                        <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
                      </svg>
                    </span>
                    <h3 style={{ margin: '4px 0 0', fontSize: '22px' }}>BS Software Engineering</h3>
                    <div style={{ fontSize: '14px', color: '#B5BAC8' }}>COMSATS University Islamabad, Wah Campus</div>
                    <div className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                      Feb 2021 – Mar 2025
                    </div>
                    <div
                      style={{
                        paddingTop: '12px',
                        borderTop: '1px solid #1A1E29',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        fontSize: '14px',
                        color: '#C9CDD8',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <span
                          className="mono"
                          style={{ width: '64px', flex: 'none', fontSize: '11px', color: '#6B7183', paddingTop: '2px' }}
                        >
                          FYP
                        </span>
                        Hackathon Heroes, a competitive programming platform
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <span
                          className="mono"
                          style={{ width: '64px', flex: 'none', fontSize: '11px', color: '#6B7183', paddingTop: '2px' }}
                        >
                          EVENT
                        </span>
                        CUI Tech Summit '24, web development competition
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      border: '1px solid #1E2230',
                      borderRadius: '18px',
                      background: '#0D0F15',
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                      relevant coursework
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '14px', color: '#C9CDD8' }}>
                      <span
                        style={{
                          padding: '7px 12px',
                          borderRadius: '10px',
                          background: '#12170A',
                          border: '1px solid #2F3B12',
                          color: '#DDF7A0',
                        }}
                      >
                        Software Quality Assurance
                      </span>
                      <span
                        style={{
                          padding: '7px 12px',
                          borderRadius: '10px',
                          background: '#12170A',
                          border: '1px solid #2F3B12',
                          color: '#DDF7A0',
                        }}
                      >
                        Software Testing and Automation
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        Requirements Engineering
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        Software Engineering
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        Project Management
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        Database Systems
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        OOP
                      </span>
                      <span style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #2A2F3D' }}>
                        Web Engineering
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    border: '1px solid #1E2230',
                    borderRadius: '18px',
                    background: '#0D0F15',
                    padding: '24px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div className="mono" style={{ fontSize: '12px', color: '#6B7183', paddingBottom: '8px' }}>
                    leadership and volunteering
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 24px',
                      padding: '12px 0',
                      borderTop: '1px solid #1A1E29',
                    }}
                  >
                    <div style={{ flex: '1 1 300px' }}>
                      <div style={{ lineHeight: '1.4', fontWeight: '500' }}>Head of Website Management · OHCA-PAK</div>
                      <div style={{ fontSize: '14px', color: '#9AA0B2', paddingTop: '6px' }}>
                        Ran the organization's Squarespace site for healthcare awareness campaigns; selected through a
                        competitive process.
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                      Aug 2024 – Mar 2025
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 24px',
                      padding: '12px 0',
                      borderTop: '1px solid #1A1E29',
                    }}
                  >
                    <div style={{ flex: '1 1 300px' }}>
                      <div style={{ lineHeight: '1.4', fontWeight: '500' }}>Student Week Organizer · COMSATS Wah</div>
                      <div style={{ fontSize: '14px', color: '#9AA0B2', paddingTop: '6px' }}>
                        Core committee for planning, scheduling and logistics.
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                      Nov 2023
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px 24px',
                      padding: '12px 0',
                      borderTop: '1px solid #1A1E29',
                    }}
                  >
                    <div style={{ flex: '1 1 300px' }}>
                      <div style={{ lineHeight: '1.4', fontWeight: '500' }}>
                        Blood Donation Camp Volunteer · COMSATS Wah
                      </div>
                      <div style={{ fontSize: '14px', color: '#9AA0B2', paddingTop: '6px' }}>
                        Participant management and on-ground operations.
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: '12px', color: '#6B7183' }}>
                      Jun 2022
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        {v.modalP && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '40',
                background: 'rgba(7,8,12,.82)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingTop: '70px',
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Product-based"
                className="panel"
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  overflowY: 'auto',
                  boxSizing: 'border-box',
                  border: '1px solid #3A4A14',
                  borderRadius: '20px',
                  background: '#0D0F15',
                  padding: '22px 20px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                      SAAS · POS · AI · ERP · SECURITY
                    </div>
                    <h3 style={{ margin: '6px 0 0', fontSize: '22px' }}>Product-based</h3>
                  </div>
                  <button
                    type="button"
                    onClick={v.closeModal}
                    aria-label="Close"
                    style={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      border: '1px solid #2A2F3D',
                      background: '#11141C',
                      color: '#E8EAF0',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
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
                <ul
                  style={{
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    HR and Project Management SaaS with 18+ modules: attendance, payroll, bonus and increment
                    calculations tested and formulas analysed.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Multi-tenant identity logic: organization-prefix IDs, employee ID required when emails match, unique
                    admin IDs and ID + email password reset.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Package design: mapped roles and screens to each package and removed dependencies and discrepancies.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Retail POS MVP on offline desktop and online web: sales, invoices, exchanges, refunds and
                    invoice-based sync.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Product variants, role permissions, dashboards and reports defined and approved with developers and
                    managers.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    AI evaluation: which AI fits which task and role, and AI agents sold as a standalone subscription.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    ERP research: gap analysis, flows and user stories, with what breaks, its impact and the fix.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Website security reviews, including AI-assisted analysis of vulnerabilities and what to close first.
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
        {v.modalJ && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '40',
                background: 'rgba(7,8,12,.82)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingTop: '70px',
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Project-based"
                className="panel"
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  overflowY: 'auto',
                  boxSizing: 'border-box',
                  border: '1px solid #3A4A14',
                  borderRadius: '20px',
                  background: '#0D0F15',
                  padding: '22px 20px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                      CLIENT SYSTEMS
                    </div>
                    <h3 style={{ margin: '6px 0 0', fontSize: '22px' }}>Project-based</h3>
                  </div>
                  <button
                    type="button"
                    onClick={v.closeModal}
                    aria-label="Close"
                    style={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      border: '1px solid #2A2F3D',
                      background: '#11141C',
                      color: '#E8EAF0',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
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
                <ul
                  style={{
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Manual and black-box testing on 2 client software systems, start to release.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Test cases and scenarios written from functional requirements and user stories.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Regression after every fix cycle, reproducing issues step by step with developers.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    UI/UX, cross-browser and device checks, with logs and re-test results in Jira and Trello.
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
        {v.modalF && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '40',
                background: 'rgba(7,8,12,.82)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingTop: '70px',
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Freelancing"
                className="panel"
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  overflowY: 'auto',
                  boxSizing: 'border-box',
                  border: '1px solid #3A4A14',
                  borderRadius: '20px',
                  background: '#0D0F15',
                  padding: '22px 20px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                      CLIENT WEB PROJECTS
                    </div>
                    <h3 style={{ margin: '6px 0 0', fontSize: '22px' }}>Freelancing</h3>
                  </div>
                  <button
                    type="button"
                    onClick={v.closeModal}
                    aria-label="Close"
                    style={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      border: '1px solid #2A2F3D',
                      background: '#11141C',
                      color: '#E8EAF0',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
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
                <ul
                  style={{
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Manual and black-box testing of client websites and e-commerce stores before delivery.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Shopify, Wix, Squarespace and custom sites checked for function, usability and responsiveness.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Step-by-step bug reports, verified directly with clients after each fix.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Several client projects at once, with clear priorities and on-time status updates.
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
        {v.modalE && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '40',
                background: 'rgba(7,8,12,.82)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingTop: '70px',
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Education"
                className="panel"
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  overflowY: 'auto',
                  boxSizing: 'border-box',
                  border: '1px solid #3A4A14',
                  borderRadius: '20px',
                  background: '#0D0F15',
                  padding: '22px 20px',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '11px', color: '#C6F432' }}>
                      BS SOFTWARE ENGINEERING
                    </div>
                    <h3 style={{ margin: '6px 0 0', fontSize: '22px' }}>Education</h3>
                  </div>
                  <button
                    type="button"
                    onClick={v.closeModal}
                    aria-label="Close"
                    style={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      border: '1px solid #2A2F3D',
                      background: '#11141C',
                      color: '#E8EAF0',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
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
                <ul
                  style={{
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    COMSATS University Islamabad, Wah Campus · Feb 2021 – Mar 2025.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Coursework: Software Quality Assurance, Software Testing and Automation, Requirements Engineering,
                    Database Systems, Web Engineering.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Final year project: Hackathon Heroes, a competitive programming platform.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    CUI Tech Summit ’24 web development competition participant.
                  </li>
                  <li
                    style={{
                      position: 'relative',
                      paddingLeft: '18px',
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: '#C9CDD8',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '9px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '2px',
                        background: '#C6F432',
                      }}
                    ></span>
                    Head of Website Management at OHCA-PAK; Student Week organizer; blood donation camp volunteer.
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}

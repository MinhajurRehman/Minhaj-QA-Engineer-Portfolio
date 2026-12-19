// Animated counters that count up each time they scroll into view.
// Every value from `v` comes from src/hooks/usePortfolio.js.
export default function Stats({ v }) {
  return (
    <>
      <section
        ref={v.statsRef}
        className="stats"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          borderBottom: '1px solid #1A1E29',
          textAlign: 'center',
        }}
      >
        <div
          style={{ padding: '26px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
        >
          <div
            className="num"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 3.1vw, 60px)',
              fontWeight: '600',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: '1',
            }}
          >
            {v.s1}
            <span style={{ color: '#C6F432' }}>+</span>
          </div>
          <div
            className="mono lbl"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#9AA0B2' }}
          >
            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '8px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            years_in_qa
          </div>
        </div>
        <div
          style={{ padding: '26px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
        >
          <div
            className="num"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 3.1vw, 60px)',
              fontWeight: '600',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: '1',
            }}
          >
            {v.s2}
            <span style={{ color: '#C6F432' }}>+</span>
          </div>
          <div
            className="mono lbl"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#9AA0B2' }}
          >
            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '8px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="14"
                height="14"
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
            bugs_reported
          </div>
        </div>
        <div
          style={{ padding: '26px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
        >
          <div
            className="num"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 3.1vw, 60px)',
              fontWeight: '600',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: '1',
            }}
          >
            {v.s3}
            <span style={{ color: '#C6F432' }}>+</span>
          </div>
          <div
            className="mono lbl"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#9AA0B2' }}
          >
            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '8px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="14"
                height="14"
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
            apis_tested
          </div>
        </div>
        <div
          style={{ padding: '26px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
        >
          <div
            className="num"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(40px, 3.1vw, 60px)',
              fontWeight: '600',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: '1',
            }}
          >
            {v.s4}
            <span style={{ color: '#C6F432' }}>+</span>
          </div>
          <div
            className="mono lbl"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#9AA0B2' }}
          >
            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '8px',
                background: '#1B2410',
                color: '#C6F432',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="14"
                height="14"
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
            products_and_systems
          </div>
        </div>
      </section>
    </>
  );
}

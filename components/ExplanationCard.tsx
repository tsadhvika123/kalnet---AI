// ─── components/ExplanationCard.tsx ──────────────────────────────────────────
//
// This component displays the AI-generated explanation.
// It has THREE states:
//   1. Loading  → shows an animated skeleton (placeholder)
//   2. Error    → shows a friendly error message
//   3. Success  → shows the topic + explanation text
// ─────────────────────────────────────────────────────────────────────────────

'use client'

interface ExplanationCardProps {
  topic: string
  explanation: string
  isLoading: boolean
  error: string
}

// ── Loading Skeleton ──────────────────────────────────────────────────────────
// Shows animated grey bars while the AI is thinking.
// This is better UX than just a spinner — it shows WHERE content will appear.
function LoadingSkeleton() {
  return (
    <div style={{ padding: '32px', animation: 'fadeUp 0.3s ease forwards' }}>

      {/* Fake "topic" label */}
      <div className="shimmer" style={{ height: '12px', width: '80px', borderRadius: '6px', marginBottom: '24px' }} />

      {/* Fake "topic title" */}
      <div className="shimmer" style={{ height: '28px', width: '55%', borderRadius: '8px', marginBottom: '24px' }} />

      {/* Fake explanation lines */}
      {[100, 92, 85, 78, 60].map((w, i) => (
        <div
          key={i}
          className="shimmer"
          style={{
            height: '14px',
            width: `${w}%`,
            borderRadius: '6px',
            marginBottom: '12px',
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}

      {/* Loading dots + message */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '28px' }}>
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              width: '6px', height: '6px',
              borderRadius: '50%',
              background: 'var(--mid)',
              animation: `pulse-dot 1.4s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
        <span style={{ fontSize: '0.85rem', color: 'var(--mid)', fontFamily: 'DM Sans, sans-serif' }}>
          Generating explanation…
        </span>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ExplanationCard({ topic, explanation, isLoading, error }: ExplanationCardProps) {

  // Don't render the card at all if there's nothing to show
  if (!isLoading && !explanation && !error) return null

  return (
    <div
      className="fade-up"
      style={{
        background: 'var(--card)',
        border: '2px solid var(--border)',
        borderRadius: '20px',
        overflow: 'hidden',
        marginTop: '28px',
      }}
    >

      {/* ── Loading State ─────────────────────────────────── */}
      {isLoading && <LoadingSkeleton />}

      {/* ── Error State ───────────────────────────────────── */}
      {!isLoading && error && (
        <div style={{ padding: '32px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          {/* Warning icon */}
          <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <p style={{
              fontFamily: 'Sora, sans-serif',
              fontWeight: 600,
              fontSize: '1rem',
              color: 'var(--ink)',
              marginBottom: '6px',
            }}>
              Something went wrong
            </p>
            <p style={{ fontFamily: 'DM Sans, sans-serif', color: 'var(--mid)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {error}
            </p>
          </div>
        </div>
      )}

      {/* ── Success State: The Explanation ────────────────── */}
      {!isLoading && !error && explanation && (
        <div style={{ padding: '32px 36px' }}>

          {/* "TOPIC" label */}
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}>
            Topic
          </p>

          {/* The topic name */}
          <h2 style={{
            fontFamily: 'Sora, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            color: 'var(--ink)',
            marginBottom: '24px',
            lineHeight: 1.2,
          }}>
            {topic}
          </h2>

          {/* Divider */}
          <div style={{ height: '2px', background: 'var(--border)', marginBottom: '24px', borderRadius: '1px' }} />

          {/* The AI explanation text */}
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '1.05rem',
            lineHeight: 1.85,
            color: '#2a2520',
            fontWeight: 400,
          }}>
            {explanation}
          </p>

          {/* Footer: AI badge */}
          <div style={{
            marginTop: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span style={{
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.08em',
              padding: '4px 10px',
              borderRadius: '999px',
              textTransform: 'uppercase',
            }}>
              ✦ Gemini AI
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--mid)', fontFamily: 'DM Sans, sans-serif' }}>
              Always verify with your textbook.
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

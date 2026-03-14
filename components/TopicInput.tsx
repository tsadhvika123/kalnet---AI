// ─── components/TopicInput.tsx ────────────────────────────────────────────────
//
// This is a REACT COMPONENT — a reusable piece of UI.
//
// WHAT IS A COMPONENT?
//   Think of it like a LEGO brick. You design it once, use it anywhere.
//   This component = the input box + the "Explain Topic" button.
//
// PROPS:
//   Components receive "props" (short for properties) — data passed in from the parent.
//   This component receives:
//     - value: the current text in the input
//     - onChange: function called when user types
//     - onSubmit: function called when button is clicked
//     - isLoading: whether the AI is currently generating (disables the button)
// ─────────────────────────────────────────────────────────────────────────────

'use client'  // This tells Next.js this component runs in the BROWSER (not server)

interface TopicInputProps {
  value: string
  onChange: (val: string) => void
  onSubmit: () => void
  isLoading: boolean
}

const EXAMPLE_TOPICS = [
  "Newton's Laws", "Photosynthesis", "Binary Search",
  "World War II", "The Water Cycle", "Pythagoras Theorem"
]

export default function TopicInput({ value, onChange, onSubmit, isLoading }: TopicInputProps) {

  // Handle keyboard: submit on Enter (but allow Shift+Enter for new lines)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()   // stop a newline being added
      onSubmit()
    }
  }

  return (
    <div className="w-full">

      {/* ── Textarea Input ───────────────────────────────── */}
      <div
        style={{
          background: 'var(--card)',
          border: '2px solid var(--border)',
          borderRadius: '16px',
          overflow: 'hidden',
          transition: 'border-color 0.2s',
        }}
        onFocusCapture={e => (e.currentTarget.style.borderColor = 'var(--ink)')}
        onBlurCapture={e  => (e.currentTarget.style.borderColor = 'var(--border)')}
      >
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a study topic… e.g. Photosynthesis"
          rows={3}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '20px 24px 12px',
            background: 'transparent',
            color: 'var(--ink)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '1.05rem',
            resize: 'none',
            border: 'none',
          }}
        />

        {/* ── Bottom bar: hint + button ─────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px 12px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--mid)', fontFamily: 'DM Sans, sans-serif' }}>
            Press Enter to explain
          </span>

          {/* Submit Button */}
          <button
            onClick={onSubmit}
            disabled={isLoading || !value.trim()}
            style={{
              background: isLoading || !value.trim() ? 'var(--border)' : 'var(--ink)',
              color: isLoading || !value.trim() ? 'var(--mid)' : 'var(--paper)',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 22px',
              fontFamily: 'Sora, sans-serif',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: isLoading || !value.trim() ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              letterSpacing: '0.01em',
            }}
          >
            {isLoading ? 'Thinking…' : 'Explain Topic →'}
          </button>
        </div>
      </div>

      {/* ── Example Topic Pills ───────────────────────────── */}
      {/* These are clickable shortcuts so students can try example topics */}
      <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--mid)', alignSelf: 'center', fontFamily: 'DM Sans, sans-serif' }}>
          Try:
        </span>
        {EXAMPLE_TOPICS.map(topic => (
          <button
            key={topic}
            onClick={() => onChange(topic)}
            disabled={isLoading}
            style={{
              background: 'transparent',
              border: '1.5px solid var(--border)',
              borderRadius: '999px',
              padding: '4px 14px',
              fontSize: '0.8rem',
              color: 'var(--mid)',
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)'
              ;(e.currentTarget as HTMLElement).style.color = 'var(--ink)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
              ;(e.currentTarget as HTMLElement).style.color = 'var(--mid)'
            }}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  )
}

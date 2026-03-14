// ─── app/page.tsx ─────────────────────────────────────────────────────────────
//
// This is the MAIN PAGE of the app (shown at the "/" route).
//
// KEY CONCEPTS USED HERE:
//
// 1. 'use client' — This page needs interactivity (user typing, button clicks),
//    so we tell Next.js to run it in the browser, not just on the server.
//
// 2. useState — React hook to store and update values.
//    When state changes, React automatically re-renders the UI.
//    We use it for: topic text, explanation, loading status, and errors.
//
// 3. handleExplain — The main function:
//    a. Validates input
//    b. Calls our /api/explain endpoint
//    c. Updates state with the result
// ─────────────────────────────────────────────────────────────────────────────

'use client'

import { useState } from 'react'
import TopicInput from '@/components/TopicInput'
import ExplanationCard from '@/components/ExplanationCard'

export default function HomePage() {

  // ── State ──────────────────────────────────────────────────────────────────
  // These are like "variables" that React watches.
  // Whenever they change, the page automatically updates.

  const [topic, setTopic]           = useState('')         // what the user typed
  const [explanation, setExplanation] = useState('')       // the AI's answer
  const [isLoading, setIsLoading]   = useState(false)      // is the AI working?
  const [error, setError]           = useState('')         // any error message

  // ── handleExplain ──────────────────────────────────────────────────────────
  // This runs when the student clicks "Explain Topic"
  const handleExplain = async () => {

    // Basic validation
    if (!topic.trim()) {
      setError('Please enter a topic to continue.')
      return
    }

    // Reset previous results and start loading
    setError('')
    setExplanation('')
    setIsLoading(true)

    try {
      // Send a POST request to our Next.js API route
      // This calls our backend which then calls Gemini
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim() }),
        // ^ converts the JS object to JSON string: '{"topic":"Photosynthesis"}'
      })

      // Parse the JSON response back into a JS object
      const data = await response.json()

      if (!response.ok) {
        // Server returned an error (4xx or 5xx status)
        setError(data.error || 'Something went wrong. Please try again.')
      } else {
        // Success! Store the explanation
        setExplanation(data.explanation)
      }

    } catch {
      // Network error (e.g. no internet connection)
      setError('Network error. Please check your connection and try again.')
    } finally {
      // Always runs — stop the loading spinner
      setIsLoading(false)
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <main style={{ minHeight: '100vh', padding: '0 24px 80px' }}>

      {/* ── Decorative top bar ──────────────────────────── */}
      <div style={{
        background: 'var(--ink)',
        height: '4px',
        marginBottom: '0',
      }} />

      {/* ── Header ──────────────────────────────────────── */}
      <header style={{
        maxWidth: '720px',
        margin: '0 auto',
        paddingTop: '56px',
        paddingBottom: '48px',
        borderBottom: '1.5px solid var(--border)',
        marginBottom: '48px',
      }}>

        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '36px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'var(--ink)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: '18px' }}>✦</span>
          </div>
          <span style={{
            fontFamily: 'Sora, sans-serif',
            fontWeight: 700,
            fontSize: '0.95rem',
            letterSpacing: '0.02em',
            color: 'var(--ink)',
          }}>
            KALNET Study AI
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: 'Sora, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          lineHeight: 1.1,
          color: 'var(--ink)',
          marginBottom: '16px',
          letterSpacing: '-0.02em',
        }}>
          Any topic,<br />
          <span style={{ color: 'var(--accent)' }}>explained simply.</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '1.05rem',
          color: 'var(--mid)',
          lineHeight: 1.7,
          maxWidth: '520px',
          fontWeight: 300,
        }}>
          Enter any study topic and our AI instantly gives you a clear,
          student-friendly explanation — no more confusing textbook jargon.
        </p>
      </header>

      {/* ── Main content ────────────────────────────────── */}
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>

        {/* The input component */}
        <TopicInput
          value={topic}
          onChange={setTopic}
          onSubmit={handleExplain}
          isLoading={isLoading}
        />

        {/* The explanation output (only shows when there's something to display) */}
        <ExplanationCard
          topic={topic}
          explanation={explanation}
          isLoading={isLoading}
          error={error}
        />
      </div>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer style={{
        maxWidth: '720px',
        margin: '64px auto 0',
        paddingTop: '24px',
        borderTop: '1.5px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
      }}>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem', color: 'var(--mid)' }}>
          KALNET AI Internship Task — 2024
        </span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: 'var(--border)' }}>
          Powered by Gemini 1.5 Flash
        </span>
      </footer>
    </main>
  )
}

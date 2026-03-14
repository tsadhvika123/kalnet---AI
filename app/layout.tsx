import type { Metadata } from 'next'
import './globals.css'

// ─── Metadata ────────────────────────────────────────────────────────────────
// Next.js uses this to set the <title> and <meta description> in the HTML <head>
export const metadata: Metadata = {
  title: 'KALNET Study AI — Topic Explainer',
  description: 'Enter any study topic and get a clear, student-friendly explanation powered by AI.',
}

// ─── Root Layout ─────────────────────────────────────────────────────────────
// This wraps EVERY page in your app.
// Think of it like a "master template" — header, footer, global styles all go here.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode   // children = whatever page is currently being shown
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

// ─── app/api/explain/route.ts ─────────────────────────────────────────────────
//
// This is your BACKEND API endpoint.
// URL: POST /api/explain
//
// HOW NEXT.JS API ROUTES WORK:
//   - Any file inside app/api/.../route.ts becomes an API endpoint automatically.
//   - You export named functions like GET, POST, PUT, DELETE.
//   - Next.js handles all the HTTP server stuff — you just write logic.
//
// WHY DO WE NEED THIS?
//   - Your Gemini API key must NEVER be exposed in the browser (frontend).
//   - This route runs on the SERVER, keeping your key safe.
//   - The frontend sends a request here → this calls Gemini → sends back the result.
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from 'next/server'
import { getExplanation } from '@/lib/aiClient'

// ─── POST Handler ─────────────────────────────────────────────────────────────
// This function runs when the frontend sends a POST request to /api/explain
export async function POST(request: NextRequest) {
  try {

    // 1. Parse the JSON body sent by the frontend
    //    The frontend sends: { "topic": "Photosynthesis" }
    const body = await request.json()
    const topic: string = body.topic?.trim()

    // 2. Validate — make sure the topic isn't empty
    if (!topic) {
      // Return a 400 Bad Request response with an error message
      return NextResponse.json(
        { error: 'Please enter a topic to continue.' },
        { status: 400 }
      )
    }

    // 3. Call our AI helper function (in lib/aiClient.ts)
    const explanation = await getExplanation(topic)

    // 4. Return the explanation as JSON with a 200 OK status
    return NextResponse.json({ explanation }, { status: 200 })

  } catch (error) {
    // If anything goes wrong (API down, invalid key, etc.), catch it here
    console.error('[/api/explain] Error:', error)

    return NextResponse.json(
      { error: 'Something went wrong. Please try again in a moment.' },
      { status: 500 }
    )
  }
}

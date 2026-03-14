// ─── lib/aiClient.ts ─────────────────────────────────────────────────────────
//
// This file handles ALL communication with Google's Gemini AI.
// It is kept separate so you can easily swap the AI provider later.
//
// HOW GEMINI API WORKS:
//   1. You get a free API key from https://aistudio.google.com
//   2. You send it a "prompt" (a text instruction)
//   3. It returns a generated text response
// ─────────────────────────────────────────────────────────────────────────────

import { GoogleGenerativeAI } from '@google/generative-ai'

// ─── Build the prompt ────────────────────────────────────────────────────────
// We craft a very specific instruction so Gemini gives student-friendly output.
// The better the prompt, the better the explanation!
export function buildPrompt(topic: string): string {
  return `
You are a friendly and patient teacher explaining concepts to students aged 13–18.

Explain the following topic in simple, clear language that a student can easily understand:
Topic: "${topic}"

Guidelines:
- Use short sentences and simple words
- Give a real-world analogy or example if helpful
- Keep the explanation between 80–150 words
- Do NOT use bullet points — write in flowing paragraphs
- End with one sentence that makes it interesting or memorable

Respond with ONLY the explanation. No titles, no labels, no "Sure!" preamble.
  `.trim()
}

// ─── getExplanation ──────────────────────────────────────────────────────────
// This is the main function your API route will call.
// It takes a topic string and returns the AI-generated explanation.
export async function getExplanation(topic: string): Promise<string> {

  // Read the API key from environment variables (set in .env.local)
  const apiKey = "AIzaSyBjCt5bxldeNv7LloHOXzU5cAOqR5JzJsc"

  // Initialize the Gemini client with your API key
  const genAI = new GoogleGenerativeAI(apiKey!)

  // Choose the model — gemini-1.5-flash is fast and FREE on the free tier
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' })

  // Build the prompt and send it to Gemini
  const prompt = buildPrompt(topic)
  const result = await model.generateContent(prompt)

  // Extract the text from the response object
  const text = result.response.text()

  if (!text) {
    throw new Error('Gemini returned an empty response.')
  }

  return text.trim()
}

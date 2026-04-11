import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const maxDuration = 60

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!)

export async function POST(req: NextRequest) {
  if (!process.env.GOOGLE_AI_API_KEY) {
    return NextResponse.json({ error: 'GOOGLE_AI_API_KEY not configured' }, { status: 500 })
  }

  let body: {
    mode: 'generate' | 'feedback'
    resumeText?: string
    jobDescription?: string
    question?: string
    answer?: string
  }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { mode, resumeText, jobDescription, question, answer } = body
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  if (mode === 'generate') {
    if (!resumeText?.trim() || !jobDescription?.trim()) {
      return NextResponse.json({ error: 'Resume and job description required' }, { status: 400 })
    }

    const prompt = `Based on this student's resume and the job description, generate 6 interview questions.

STUDENT RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Generate 6 interview questions — a mix of behavioral, technical, and role-specific questions that a recruiter/engineer would actually ask for this specific role. Tailor questions to the student's background.

Format: Output ONLY the numbered list. Nothing else.
1. [question]
2. [question]
...etc`

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const result = await model.generateContentStream(prompt)
          for await (const chunk of result.stream) {
            const text = chunk.text()
            if (text) controller.enqueue(new TextEncoder().encode(text))
          }
          controller.close()
        } catch (e) {
          controller.error(e)
        }
      },
    })

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Transfer-Encoding': 'chunked' },
    })
  }

  if (mode === 'feedback') {
    if (!question || !answer) {
      return NextResponse.json({ error: 'Question and answer required' }, { status: 400 })
    }

    const prompt = `You are an experienced technical interviewer coaching an engineering student. Give specific, constructive feedback on their interview answer.

STUDENT CONTEXT:
${resumeText ? `Resume: ${resumeText.slice(0, 500)}...\n` : ''}${jobDescription ? `Target role: ${jobDescription.slice(0, 300)}...\n` : ''}

INTERVIEW QUESTION:
${question}

STUDENT'S ANSWER:
${answer}

Give feedback with these three parts:

**What worked well:** 1-2 specific things they did right.

**What to improve:** The most important thing missing or that could be stronger. Be direct and specific.

**Stronger version:** Rewrite 2-3 sentences showing how they could have answered more effectively.`

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const result = await model.generateContentStream(prompt)
          for await (const chunk of result.stream) {
            const text = chunk.text()
            if (text) controller.enqueue(new TextEncoder().encode(text))
          }
          controller.close()
        } catch (e) {
          controller.error(e)
        }
      },
    })

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Transfer-Encoding': 'chunked' },
    })
  }

  return NextResponse.json({ error: 'Invalid mode' }, { status: 400 })
}

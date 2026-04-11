import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const maxDuration = 60

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!)

export async function POST(req: NextRequest) {
  if (!process.env.GOOGLE_AI_API_KEY) {
    return NextResponse.json({ error: 'GOOGLE_AI_API_KEY not configured' }, { status: 500 })
  }

  let body: { resumeText?: string; jobDescription?: string; name?: string; company?: string; role?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { resumeText, jobDescription, name, company, role } = body

  if (!resumeText?.trim()) {
    return NextResponse.json({ error: 'Resume text is required' }, { status: 400 })
  }
  if (!jobDescription?.trim()) {
    return NextResponse.json({ error: 'Job description is required' }, { status: 400 })
  }

  const prompt = `You are an expert career coach who writes exceptional cover letters for engineering students. Write in a genuine, confident, and specific tone — never robotic or generic.

Write a personalized cover letter for this engineering student.

STUDENT INFO:
Name: ${name || '[Student Name]'}
Applying to: ${role || 'the position'} at ${company || 'the company'}

STUDENT RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Write a compelling 3-4 paragraph cover letter that:
1. Opens with a strong hook showing genuine interest in this specific company/role
2. Highlights 2-3 specific experiences/projects from their resume that directly match job requirements
3. Addresses any notable skill gaps proactively and positively
4. Closes with a confident, specific call to action

Format: Write the complete letter ready to send. Start directly with "Dear Hiring Manager,". No meta-commentary or section headers — just the letter itself. Keep it under 400 words.`

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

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

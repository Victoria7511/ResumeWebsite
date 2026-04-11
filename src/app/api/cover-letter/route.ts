import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export const maxDuration = 60

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not configured' }, { status: 500 })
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

  const system = `You are an expert career coach who writes exceptional cover letters for engineering students. You write in a genuine, confident, and specific tone — never sounding robotic or generic. The letter should directly connect the student's real experiences to what the employer needs.`

  const userMessage = `Write a personalized cover letter for this engineering student.

STUDENT INFO:
Name: ${name || '[Student Name]'}
Applying to: ${role || 'the position'} at ${company || 'the company'}

STUDENT RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Write a compelling 3-4 paragraph cover letter that:
1. Opens with a strong hook that shows genuine interest in this specific company/role (not generic)
2. Highlights 2-3 specific experiences/projects from their resume that directly match the job requirements
3. Addresses any notable skill gaps proactively and positively
4. Closes with a confident, specific call to action

Format: Write the complete letter ready to send. Start directly with "Dear Hiring Manager," (or use a specific name if provided). Do not include any meta-commentary, instructions, or section headers — just the letter itself.

Keep it under 400 words. Be specific, genuine, and human.`

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: 'claude-opus-4-6',
          max_tokens: 1000,
          system,
          messages: [{ role: 'user', content: userMessage }],
        })

        for await (const event of anthropicStream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(new TextEncoder().encode(event.delta.text))
          }
        }
        controller.close()
      } catch (e) {
        controller.error(e)
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  })
}

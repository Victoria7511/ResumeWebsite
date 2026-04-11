import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { createHash } from 'crypto'

export const maxDuration = 60

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

function hashEmail(email: string) {
  return createHash('sha256').update(email.toLowerCase().trim()).digest('hex').slice(0, 16)
}

export async function POST(req: NextRequest) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: 'GROQ_API_KEY not configured' }, { status: 500 })
  }

  let resumeText = ''
  let jobDescription = ''
  let linkedinProfile = ''
  let email = ''

  try {
    const formData = await req.formData()
    jobDescription = (formData.get('jobDescription') as string) ?? ''
    linkedinProfile = (formData.get('linkedinProfile') as string) ?? ''
    email = (formData.get('email') as string) ?? ''
    const textInput = (formData.get('resumeText') as string) ?? ''
    const file = formData.get('resumeFile') as File | null

    if (file) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        const pdfParse = (await import('pdf-parse')).default
        const data = await pdfParse(buffer)
        resumeText = data.text
      } else {
        resumeText = buffer.toString('utf-8')
      }
    } else {
      resumeText = textInput
    }
  } catch (e) {
    return NextResponse.json({ error: `Failed to parse request: ${e instanceof Error ? e.message : String(e)}` }, { status: 400 })
  }

  if (!resumeText.trim()) {
    return NextResponse.json({ error: 'Resume text is required' }, { status: 400 })
  }
  if (!jobDescription.trim()) {
    return NextResponse.json({ error: 'Job description is required' }, { status: 400 })
  }

  // Check if this email has already used their free trial
  const emailHash = email ? hashEmail(email) : null
  const usedEmails = req.cookies.get('tc_used_emails')?.value ?? ''
  if (emailHash && usedEmails.split(',').includes(emailHash)) {
    return NextResponse.json({ error: 'FREE_TRIAL_USED' }, { status: 403 })
  }

  const prompt = `You are an expert AI career coach specializing in helping engineering students land internships and entry-level roles at top tech companies. You give specific, honest, and actionable advice based on the student's actual background. Reference their real experiences and skills directly — never give generic advice.

Analyze this engineering student's profile against the job description and produce a detailed coaching report.

STUDENT RESUME:
${resumeText}
${linkedinProfile ? `\nLINKEDIN PROFILE:\n${linkedinProfile}\n` : ''}
TARGET JOB DESCRIPTION:
${jobDescription}

Write a comprehensive coaching report with these exact sections:

## 🎯 Match Score
Give an overall match percentage (e.g., "72% match") and a 2-3 sentence honest summary of how well they fit this specific role.

## ✅ Your Strengths for This Role
List 4-5 specific skills, projects, or experiences from their resume that are directly relevant to this job. Be specific — name the actual technologies, projects, or achievements.

## 🚨 Critical Skill Gaps
List the most important missing qualifications. For each gap, explain specifically why it matters for this role. Be honest but constructive.

## 🛠️ Projects to Build (Priority Order)
Suggest 4-5 concrete projects to fill the gaps. For each project:
- **Project name**: what to build
- **Technologies**: specific stack to use
- **Why it helps**: how it addresses a gap in their profile
- **Timeline**: realistic estimate in days/weeks

## 📝 Resume Quick Wins
Give 5 specific, actionable suggestions to improve their resume for this application. Point to specific bullets they should change or add.

## 📅 30-Day Action Plan
Create a week-by-week plan:
- **Week 1**: Immediate resume/application actions
- **Week 2**: First project to start building
- **Week 3-4**: Continue projects + networking steps`

  const oneYear = 60 * 60 * 24 * 365
  const newUsedEmails = emailHash
    ? [...new Set([...usedEmails.split(',').filter(Boolean), emailHash])].join(',')
    : usedEmails

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const chatStream = await groq.chat.completions.create({
          model: 'llama-3.3-70b-versatile',
          max_tokens: 4000,
          messages: [{ role: 'user', content: prompt }],
          stream: true,
        })

        for await (const chunk of chatStream) {
          const text = chunk.choices[0]?.delta?.content ?? ''
          if (text) controller.enqueue(new TextEncoder().encode(text))
        }
        controller.close()
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e)
        controller.enqueue(new TextEncoder().encode(`\n\n[ERROR: ${msg}]`))
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'Set-Cookie': `tc_used_emails=${newUsedEmails}; Max-Age=${oneYear}; Path=/; HttpOnly; SameSite=Lax`,
    },
  })
}

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata = { title: 'How It Works — TechCoach AI' }

const steps = [
  {
    n: '01', icon: '📄', title: 'Upload your resume',
    desc: 'Paste your resume text or upload a PDF. Optionally add your LinkedIn profile for a fuller picture of your background.',
    note: 'TechCoach reads your actual experience — projects, skills, coursework, internships — not just keywords.',
  },
  {
    n: '02', icon: '📋', title: 'Paste the job description',
    desc: 'Copy the full job posting from LinkedIn, Indeed, or the company\'s website and paste it in.',
    note: 'We extract every requirement, preferred skill, and keyword to understand exactly what they\'re looking for.',
  },
  {
    n: '03', icon: '🤖', title: 'AI analyzes the gap',
    desc: 'Claude AI cross-references your profile against the role and identifies exactly what you have, what you\'re missing, and what matters most.',
    note: 'This is where generic advice ends — the analysis is specific to you vs. this exact role.',
  },
  {
    n: '04', icon: '📊', title: 'Get your coaching report',
    desc: 'Receive a full report: match score, strengths, skill gaps, 4–5 portfolio projects to build, resume quick-wins, and a 30-day action plan.',
    note: 'Each project suggestion includes the exact tech stack and why it directly addresses a gap for this role.',
  },
]

const sampleOutput = `## 🎯 Match Score
**68% match** — Strong fundamentals but missing 2 critical areas.

## ✅ Your Strengths
- **Python + data pipelines** — Your ML project aligns with their data requirements
- **SQL experience** — 3 mentions in the job description; you have it covered
- **Team collaboration** — Your capstone shows the cross-functional work they want

## 🚨 Skill Gaps
- **Docker/containerization** — Required for deployment; not on your resume
- **REST API design** — Listed as "must have"; your projects don't show backend API work
- **AWS basics** — Mentioned 4x; no cloud experience visible

## 🛠️ Projects to Build

**1. Dockerized Flask API** (8 days)
Build a REST API serving your ML model, containerized with Docker.
→ Addresses both the API design and Docker gaps directly

**2. AWS Lambda Microservice** (5 days)
Deploy a serverless function with API Gateway on AWS.
→ Gets you cloud experience without a complex AWS setup

## 📅 30-Day Plan
Week 1: Update resume bullets · apply today with current profile
Week 2: Build the Flask API · push to GitHub
Week 3–4: AWS project + reach out to 5 engineers at this company`

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-4">How TechCoach AI works</h1>
          <p className="text-indigo-100 text-lg">From resume to action plan in 60 seconds — here&apos;s exactly what happens.</p>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-5">
          {steps.map(s => (
            <div key={s.n} className="flex gap-5 items-start bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0">{s.n}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{s.icon}</span>
                  <h3 className="font-bold text-gray-900">{s.title}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-2">{s.desc}</p>
                <p className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-2">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DEMO ── */}
      <section className="py-20 px-6 bg-indigo-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Live Demo</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">See what you&apos;ll get</h2>
            <p className="text-gray-500 text-sm">A real example coaching report for a student targeting a software engineering internship.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Sample output */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-gray-400 text-xs ml-2">TechCoach AI — Coaching Report</span>
              </div>
              <pre className="p-5 text-xs text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 max-h-96 overflow-y-auto font-mono">
                {sampleOutput}
              </pre>
            </div>

            {/* What's included */}
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Every report includes:</h3>
              {[
                { icon: '🎯', label: 'Match score', desc: 'A percentage showing how well you fit the role right now.' },
                { icon: '✅', label: 'Your strengths', desc: 'Specific skills and projects from your resume that directly align.' },
                { icon: '🚨', label: 'Skill gaps', desc: 'Honest assessment of what\'s missing and why it matters.' },
                { icon: '🛠️', label: '4–5 portfolio projects', desc: 'What to build, what stack to use, and why it helps.' },
                { icon: '📝', label: 'Resume improvements', desc: '5 specific changes to make your resume stronger for this role.' },
                { icon: '📅', label: '30-day action plan', desc: 'Week-by-week milestones to get application-ready fast.' },
              ].map(item => (
                <div key={item.label} className="flex gap-3 bg-white border border-gray-100 rounded-xl p-4">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <span className="font-semibold text-gray-900 text-sm">{item.label}</span>
                    <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <Link href="/coach" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-7 py-3.5 rounded-xl transition-colors text-sm">
                  Try it with your resume →
                </Link>
                <p className="text-gray-400 text-xs mt-2">Free · No signup required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 TOOLS ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Three tools, one platform</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: '🔍', title: 'Resume Analyzer', badge: 'FREE', color: 'green', points: ['Upload PDF or paste text', 'Match score vs. the job', 'Skill gap breakdown', 'Projects to build', '30-day action plan'] },
              { icon: '✉️', title: 'Cover Letter', badge: 'FREE', color: 'green', points: ['Personalized to your resume', 'Connects your experience to the role', 'Addresses skill gaps positively', 'Under 400 words', 'Ready to send'] },
              { icon: '🎤', title: 'Mock Interview', badge: 'PRO', color: 'purple', points: ['6 role-specific questions', 'Behavioral + technical mix', 'Type your answers', 'AI feedback on each answer', 'Stronger rewritten version'] },
            ].map(t => (
              <div key={t.title} className="border border-gray-200 rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-2xl">{t.icon}</span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${t.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>{t.badge}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{t.title}</h3>
                <ul className="space-y-2">
                  {t.points.map(p => (
                    <li key={p} className="flex items-start gap-2 text-xs text-gray-500">
                      <span className="text-indigo-500 flex-shrink-0 mt-0.5">✓</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-6 bg-indigo-600 text-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">See it work on your actual resume</h2>
          <p className="text-indigo-100 text-sm mb-6">60 seconds. No account needed.</p>
          <Link href="/coach" className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-8 py-3.5 rounded-xl inline-block transition-colors">
            Analyze my resume — free →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

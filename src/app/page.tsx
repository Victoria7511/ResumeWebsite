'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

function EmailCapture() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) { setError('Please fill in both fields.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email.'); return }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center shadow-xl border border-gray-100">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">✅</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">You&apos;re on the list!</h3>
        <p className="text-gray-500 text-sm mb-5">
          Thanks <strong>{name}</strong>! We&apos;ll send updates to <strong>{email}</strong>.
        </p>
        <Link href="/coach" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors">
          Try the app now — it&apos;s free →
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-1">Get early access</h3>
      <p className="text-gray-400 text-sm mb-6">Join students already getting more interviews.</p>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Your full name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-400"
        />
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-400"
        />
        {error && <p className="text-red-500 text-xs">{error}</p>}
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
          Join the waitlist — free
        </button>
      </div>
      <p className="text-xs text-gray-400 text-center mt-3">No spam. Unsubscribe anytime.</p>
    </form>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              AI-powered · Built for engineering students
            </span>
            <h1 className="text-5xl font-extrabold leading-tight mb-5">
              Stop sending<br />resumes into<br />the void.
            </h1>
            <p className="text-indigo-100 text-lg leading-relaxed mb-8 max-w-md">
              TechCoach AI analyzes your resume against any job description and gives you a personalized game plan — skill gaps, projects to build, and a cover letter that actually gets read.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/coach" className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-7 py-3.5 rounded-xl text-sm transition-colors">
                Analyze my resume — first one free
              </Link>
              <Link href="/how-it-works" className="border border-white/30 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors">
                See how it works
              </Link>
            </div>
          </div>
          <div><EmailCapture /></div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <div className="bg-gray-900 text-gray-300 py-4 px-6 text-sm text-center">
        Students from <span className="text-white font-semibold">Penn State, Georgia Tech, MIT, UT Austin</span> landing roles at{' '}
        <span className="text-white font-semibold">Google, Amazon, Microsoft, Meta</span>
      </div>

      {/* ── WHAT WE DO ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to stand out</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Unlike generic career platforms, TechCoach reads your actual profile and tells you exactly what to do — specific to you and the role you&apos;re targeting.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🔍', title: 'Skill Gap Analysis', desc: 'See exactly what you\'re missing for a specific role and why it matters.' },
              { icon: '🛠️', title: 'Project Suggestions', desc: '4–5 portfolio projects tailored to fill your gaps, with stack and timeline.' },
              { icon: '✉️', title: 'Cover Letter', desc: 'A personalized cover letter connecting your experience to the role.' },
              { icon: '🎤', title: 'Mock Interview', desc: 'Role-specific questions and AI feedback on every answer you give.' },
            ].map(f => (
              <div key={f.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-base">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTOS / ABOUT THE FOUNDER ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built by a student, for students</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              I went through the same frustrating job search as you. I built the tool I wish I had.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {/* Photo 1 — Headshot */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden bg-white">
                <Image
                  src="/images/professionalphoto.jpg"
                  alt="Professional headshot"
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">The Founder</span>
                <p className="font-semibold text-gray-900 mt-1">Engineering student at Penn State</p>
                <p className="text-gray-500 text-sm mt-1">Studying the intersection of technology and people — and building tools that make a real difference.</p>
              </div>
            </div>

            {/* Photo 2 — Campus involvement */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/campusinvolvement.jpeg"
                  alt="Engineering Orientation Network executive board"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">Campus Leader</span>
                <p className="font-semibold text-gray-900 mt-1">Engineering Orientation Network</p>
                <p className="text-gray-500 text-sm mt-1">Executive board member helping incoming engineering students navigate Penn State and find their community.</p>
              </div>
            </div>

            {/* Photo 3 — Graduation */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/highschoolgraduation.JPG"
                  alt="High school graduation with grandparents"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">The Beginning</span>
                <p className="font-semibold text-gray-900 mt-1">Where the journey started</p>
                <p className="text-gray-500 text-sm mt-1">Graduation day — the moment that set everything in motion. Now paying it forward by helping other students succeed.</p>
              </div>
            </div>

          </div>

          <div className="text-center mt-10">
            <Link href="/about" className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm transition-colors">
              Read my full story →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS TEASER ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Get your coaching report in 60 seconds</h2>
          <p className="text-gray-500 mb-12 text-sm">No account needed. No fluff. Just actionable insights about your specific situation.</p>
          <div className="grid md:grid-cols-3 gap-6 text-left mb-12">
            {[
              { n: '01', title: 'Upload your resume', desc: 'Paste text or upload a PDF. Add your LinkedIn profile for extra context.' },
              { n: '02', title: 'Paste the job description', desc: 'Copy any job posting from LinkedIn, Indeed, or a company\'s careers page.' },
              { n: '03', title: 'Get your action plan', desc: 'Receive your match score, skill gaps, projects to build, and a 30-day plan.' },
            ].map(s => (
              <div key={s.n} className="flex gap-4 items-start bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">{s.n}</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">{s.title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/how-it-works" className="inline-block border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-semibold px-6 py-3 rounded-xl text-sm transition-colors mr-3">
            See full walkthrough
          </Link>
          <Link href="/coach" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors">
            Try it now — free →
          </Link>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to get your first offer?</h2>
          <p className="text-indigo-100 mb-8">Paste your resume and a job description. Get a full coaching report in under 60 seconds — completely free.</p>
          <Link href="/coach" className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-10 py-4 rounded-xl text-base inline-block transition-colors">
            Analyze My Resume Now →
          </Link>
          <p className="text-indigo-200 text-xs mt-4">No account required · Free to start</p>
        </div>
      </section>

      <Footer />
    </div>
  )
}

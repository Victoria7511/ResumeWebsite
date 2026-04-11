'use client'

import { useState, useRef, useCallback } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

type Tab = 'analyze' | 'cover-letter' | 'mock-interview'

interface InterviewMessage {
  role: 'ai' | 'user' | 'feedback'
  content: string
}

// --- Streaming helper ---
async function streamToState(
  url: string,
  options: RequestInit,
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (msg: string) => void,
) {
  try {
    const res = await fetch(url, options)
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Request failed' }))
      onError(err.error ?? 'Something went wrong')
      return
    }
    if (res.status === 403) {
      onError('FREE_TRIAL_USED')
      return
    }
    if (!res.body) { onError('No response body'); return }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      onChunk(decoder.decode(value, { stream: true }))
    }
    onDone()
  } catch (e) {
    onError(e instanceof Error ? e.message : 'Network error')
  }
}

// --- Sub-components ---

function EmailGate({ onUnlock }: { onUnlock: (name: string, email: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) { setError('Please fill in both fields.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email.'); return }
    setError('')
    onUnlock(name.trim(), email.trim())
  }

  return (
    <div className="max-w-md mx-auto py-12 px-4 text-center">
      <div className="text-5xl mb-4">🎯</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Get your free coaching report</h2>
      <p className="text-gray-500 text-sm mb-8">Enter your name and email to unlock your first analysis — no credit card required.</p>
      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-3 text-left">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Full name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-400"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-400"
          />
        </div>
        {error && <p className="text-red-500 text-xs">{error}</p>}
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-sm transition-colors">
          Unlock my free analysis →
        </button>
        <p className="text-xs text-gray-400 text-center">No spam. Unsubscribe anytime.</p>
      </form>
    </div>
  )
}

function PaywallScreen() {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4 text-center">
      <div className="text-5xl mb-4">🔒</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">You&apos;ve used your free analysis</h2>
      <p className="text-gray-500 mb-8 text-sm">Upgrade to run unlimited analyses, generate cover letters, and access mock interviews.</p>

      <div className="grid sm:grid-cols-2 gap-5 mb-8 text-left">
        {/* Free */}
        <div className="border border-gray-200 rounded-2xl p-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Free</p>
          <p className="text-3xl font-extrabold text-gray-900 mb-4">$0</p>
          <ul className="space-y-2 text-sm text-gray-600 mb-6">
            {['1 resume analysis', 'Match score + skill gaps', 'Project suggestions', '30-day action plan'].map(f => (
              <li key={f} className="flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>
            ))}
            {['Cover letter generation', 'Mock interview', 'Unlimited analyses'].map(f => (
              <li key={f} className="flex items-center gap-2 text-gray-300"><span>✗</span>{f}</li>
            ))}
          </ul>
          <div className="w-full text-center text-sm text-gray-400 font-semibold py-2">Current plan</div>
        </div>

        {/* Pro */}
        <div className="border-2 border-indigo-600 rounded-2xl p-6 relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">Most popular</span>
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-3">Pro</p>
          <p className="text-3xl font-extrabold text-gray-900 mb-4">$9<span className="text-base font-normal text-gray-400">/mo</span></p>
          <ul className="space-y-2 text-sm text-gray-600 mb-6">
            {['Unlimited resume analyses', 'Match score + skill gaps', 'Project suggestions', '30-day action plan', 'Cover letter generation', 'Mock interview', 'Priority support'].map(f => (
              <li key={f} className="flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>
            ))}
          </ul>
          <a
            href="/contact"
            className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
          >
            Get Pro access →
          </a>
        </div>
      </div>

      <p className="text-xs text-gray-400">Questions? <a href="/contact" className="text-indigo-600 hover:underline">Contact us</a> — we&apos;ll get you set up.</p>
    </div>
  )
}

function AnalyzeTab() {
  const [userEmail, setUserEmail] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [linkedinText, setLinkedinText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [fileName, setFileName] = useState('')
  const [pdfBuffer, setPdfBuffer] = useState<File | null>(null)
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!userEmail) return <EmailGate onUnlock={(_, email) => setUserEmail(email)} />

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    setPdfBuffer(file)
    setResumeText('')
  }

  const handleAnalyze = async () => {
    if (!resumeText.trim() && !pdfBuffer) { setError('Please provide your resume.'); return }
    if (!jobDescription.trim()) { setError('Please provide a job description.'); return }
    setError(''); setResult(''); setLoading(true)

    const formData = new FormData()
    if (pdfBuffer) formData.append('resumeFile', pdfBuffer)
    else formData.append('resumeText', resumeText)
    formData.append('jobDescription', jobDescription)
    formData.append('email', userEmail)
    if (linkedinText.trim()) formData.append('linkedinProfile', linkedinText)

    await streamToState(
      '/api/analyze',
      { method: 'POST', body: formData },
      chunk => setResult(prev => prev + chunk),
      () => setLoading(false),
      msg => { setError(msg); setLoading(false) },
    )
  }

  if (error === 'FREE_TRIAL_USED') return <PaywallScreen />

  return (
    <div className="grid lg:grid-cols-2 gap-6 h-full">
      {/* Left: inputs */}
      <div className="space-y-4">
        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Your Resume <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 text-sm bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-2 rounded-lg border border-indigo-200 transition-colors"
            >
              <span>📎</span> Upload PDF
            </button>
            {fileName && <span className="text-sm text-gray-600 self-center truncate">{fileName}</span>}
          </div>
          <input ref={fileInputRef} type="file" accept=".pdf,.txt" className="hidden" onChange={handleFileChange} />
          {!pdfBuffer && (
            <textarea
              className="input-field h-40"
              placeholder="Or paste your resume text here..."
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
            />
          )}
          {pdfBuffer && (
            <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <span className="text-sm text-indigo-700">📄 {fileName}</span>
              <button className="text-xs text-red-500 hover:text-red-700" onClick={() => { setPdfBuffer(null); setFileName('') }}>Remove</button>
            </div>
          )}
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            LinkedIn Profile <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <textarea
            className="input-field h-24"
            placeholder="Paste your LinkedIn About section or key experiences..."
            value={linkedinText}
            onChange={e => setLinkedinText(e.target.value)}
          />
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Job Description <span className="text-red-500">*</span>
          </label>
          <textarea
            className="input-field h-40"
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
          />
        </div>

        {error && error !== 'FREE_TRIAL_USED' && (
          <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
        )}

        <button onClick={handleAnalyze} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? (
            <><span className="animate-spin">⟳</span> Analyzing your profile...</>
          ) : (
            <><span>🔍</span> Analyze My Profile</>
          )}
        </button>
      </div>

      {/* Right: results */}
      <div className="card p-6 overflow-y-auto max-h-[700px]">
        {!result && !loading && (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="font-semibold text-gray-600 mb-2">Your analysis will appear here</h3>
            <p className="text-sm">Fill in your resume and job description, then click Analyze.</p>
          </div>
        )}
        {(result || loading) && (
          <div>
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
              <span className="text-lg">📋</span>
              <h2 className="font-bold text-gray-900">Your Coaching Report</h2>
              {loading && <span className="ml-auto text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full animate-pulse">Generating...</span>}
            </div>
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
            </div>
            {loading && <span className="inline-block w-2 h-4 bg-indigo-400 cursor-blink ml-1" />}
          </div>
        )}
      </div>
    </div>
  )
}

function CoverLetterTab() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!resumeText.trim()) { setError('Please provide your resume text.'); return }
    if (!jobDescription.trim()) { setError('Please provide a job description.'); return }
    setError(''); setResult(''); setLoading(true)

    await streamToState(
      '/api/cover-letter',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription, name, company, role }),
      },
      chunk => setResult(prev => prev + chunk),
      () => setLoading(false),
      msg => { setError(msg); setLoading(false) },
    )
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Inputs */}
      <div className="space-y-4">
        <div className="card p-5 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
            <input className="input-field" placeholder="Jane Smith" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Company</label>
            <input className="input-field" placeholder="Google" value={company} onChange={e => setCompany(e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Role Title</label>
            <input className="input-field" placeholder="Software Engineering Intern" value={role} onChange={e => setRole(e.target.value)} />
          </div>
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Resume <span className="text-red-500">*</span></label>
          <textarea className="input-field h-36" placeholder="Paste your resume text..." value={resumeText} onChange={e => setResumeText(e.target.value)} />
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Job Description <span className="text-red-500">*</span></label>
          <textarea className="input-field h-36" placeholder="Paste the job description..." value={jobDescription} onChange={e => setJobDescription(e.target.value)} />
        </div>

        {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>}

        <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <><span className="animate-spin">⟳</span> Generating...</> : <><span>✉️</span> Generate Cover Letter</>}
        </button>
      </div>

      {/* Result */}
      <div className="card p-6 overflow-y-auto max-h-[700px]">
        {!result && !loading && (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
            <div className="text-5xl mb-4">✉️</div>
            <h3 className="font-semibold text-gray-600 mb-2">Your cover letter will appear here</h3>
            <p className="text-sm">Provide your resume, job description, and click Generate.</p>
          </div>
        )}
        {(result || loading) && (
          <div>
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
              <span>✉️</span>
              <h2 className="font-bold text-gray-900">Cover Letter</h2>
              {result && !loading && (
                <button onClick={handleCopy} className="ml-auto text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                  <span>📋</span> Copy
                </button>
              )}
              {loading && <span className="ml-auto text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full animate-pulse">Writing...</span>}
            </div>
            <div className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-mono bg-gray-50 rounded-lg p-4">
              {result}
              {loading && <span className="inline-block w-2 h-4 bg-indigo-400 cursor-blink ml-1" />}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MockInterviewTab() {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [questions, setQuestions] = useState<string[]>([])
  const [currentQ, setCurrentQ] = useState(0)
  const [answer, setAnswer] = useState('')
  const [messages, setMessages] = useState<InterviewMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [phase, setPhase] = useState<'setup' | 'interview' | 'complete'>('setup')
  const [error, setError] = useState('')

  const handleGenerateQuestions = async () => {
    if (!resumeText.trim()) { setError('Please provide your resume.'); return }
    if (!jobDescription.trim()) { setError('Please provide a job description.'); return }
    setError(''); setLoading(true)

    let raw = ''
    await streamToState(
      '/api/mock-interview',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'generate', resumeText, jobDescription }),
      },
      chunk => { raw += chunk },
      () => {
        // Parse numbered list of questions
        const lines = raw.split('\n').filter(l => /^\d+\./.test(l.trim()))
        const parsed = lines.map(l => l.replace(/^\d+\.\s*/, '').trim())
        setQuestions(parsed.length ? parsed : [raw])
        setCurrentQ(0)
        setMessages([{ role: 'ai', content: parsed[0] ?? raw }])
        setPhase('interview')
        setLoading(false)
      },
      msg => { setError(msg); setLoading(false) },
    )
  }

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return
    const userAnswer = answer
    setAnswer('')
    setMessages(prev => [...prev, { role: 'user', content: userAnswer }])
    setLoading(true)

    let feedback = ''
    await streamToState(
      '/api/mock-interview',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'feedback',
          resumeText,
          jobDescription,
          question: questions[currentQ],
          answer: userAnswer,
        }),
      },
      chunk => { feedback += chunk; setMessages(prev => {
        const last = prev[prev.length - 1]
        if (last?.role === 'feedback') return [...prev.slice(0, -1), { role: 'feedback', content: feedback }]
        return [...prev, { role: 'feedback', content: feedback }]
      }) },
      () => {
        setLoading(false)
        // Move to next question
        const nextQ = currentQ + 1
        if (nextQ < questions.length) {
          setTimeout(() => {
            setCurrentQ(nextQ)
            setMessages(prev => [...prev, { role: 'ai', content: questions[nextQ] }])
          }, 1000)
        } else {
          setPhase('complete')
        }
      },
      msg => { setError(msg); setLoading(false) },
    )
  }

  if (phase === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-5 flex gap-4 items-start">
          <span className="text-2xl">🎤</span>
          <div>
            <h3 className="font-semibold text-purple-900">Mock Interview Coach</h3>
            <p className="text-sm text-purple-700 mt-1">Get role-specific interview questions generated from your resume and target job. Practice your answers and receive AI feedback on what to improve.</p>
          </div>
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Resume <span className="text-red-500">*</span></label>
          <textarea className="input-field h-36" placeholder="Paste your resume text..." value={resumeText} onChange={e => setResumeText(e.target.value)} />
        </div>

        <div className="card p-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Job Description <span className="text-red-500">*</span></label>
          <textarea className="input-field h-36" placeholder="Paste the job description..." value={jobDescription} onChange={e => setJobDescription(e.target.value)} />
        </div>

        {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>}

        <button onClick={handleGenerateQuestions} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <><span className="animate-spin">⟳</span> Generating questions...</> : <><span>🎤</span> Start Mock Interview</>}
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-gray-900">Mock Interview</h2>
        <span className="text-sm text-gray-500">
          {phase === 'complete' ? 'Complete!' : `Question ${currentQ + 1} of ${questions.length}`}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-6">
        <div
          className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${phase === 'complete' ? 100 : ((currentQ) / questions.length) * 100}%` }}
        />
      </div>

      {/* Chat messages */}
      <div className="card p-6 mb-4 max-h-[500px] overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
            {msg.role === 'ai' && (
              <div className="max-w-[85%] bg-indigo-50 border border-indigo-100 rounded-xl rounded-tl-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🤖</span>
                  <span className="text-xs font-semibold text-indigo-600">Interview Question</span>
                </div>
                <p className="text-gray-900 text-sm leading-relaxed">{msg.content}</p>
              </div>
            )}
            {msg.role === 'user' && (
              <div className="max-w-[85%] bg-gray-800 text-white rounded-xl rounded-tr-sm p-4">
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            )}
            {msg.role === 'feedback' && (
              <div className="w-full bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">💬</span>
                  <span className="text-xs font-semibold text-green-700">AI Feedback</span>
                </div>
                <div className="markdown-content text-sm">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                </div>
                {loading && i === messages.length - 1 && <span className="inline-block w-2 h-4 bg-green-500 cursor-blink ml-1" />}
              </div>
            )}
          </div>
        ))}
        {phase === 'complete' && (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="font-bold text-gray-900 mb-2">Interview complete!</h3>
            <p className="text-gray-600 text-sm mb-4">Great practice session. Review the feedback above to identify your strongest areas and what to improve.</p>
            <button onClick={() => { setPhase('setup'); setMessages([]); setQuestions([]); setCurrentQ(0) }} className="btn-secondary text-sm">
              Start Another Interview
            </button>
          </div>
        )}
      </div>

      {/* Answer input */}
      {phase === 'interview' && (
        <div className="card p-4 flex gap-3">
          <textarea
            className="input-field flex-1 h-20 resize-none"
            placeholder="Type your answer here..."
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmitAnswer() }}
            disabled={loading}
          />
          <button onClick={handleSubmitAnswer} disabled={loading || !answer.trim()} className="btn-primary self-end px-4 py-2 text-sm whitespace-nowrap">
            {loading ? '...' : 'Submit →'}
          </button>
        </div>
      )}
      {phase === 'interview' && <p className="text-xs text-gray-400 text-center mt-2">Tip: Press Ctrl+Enter to submit</p>}
    </div>
  )
}

// --- Main Page ---

export default function CoachPage() {
  const [activeTab, setActiveTab] = useState<Tab>('analyze')

  const tabs: { id: Tab; label: string; icon: string; premium?: boolean }[] = [
    { id: 'analyze', label: 'Resume Analyzer', icon: '🔍' },
    { id: 'cover-letter', label: 'Cover Letter', icon: '✉️' },
    { id: 'mock-interview', label: 'Mock Interview', icon: '🎤', premium: true },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span className="font-bold text-gray-900">TechCoach AI</span>
          </Link>
          <div className="text-xs text-gray-500 hidden sm:block">AI-powered career coaching for engineering students</div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 py-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                  activeTab === tab.id ? 'tab-active' : 'tab-inactive'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.premium && (
                  <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">PRO</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        {activeTab === 'analyze' && <AnalyzeTab />}
        {activeTab === 'cover-letter' && <CoverLetterTab />}
        {activeTab === 'mock-interview' && <MockInterviewTab />}
      </main>
    </div>
  )
}

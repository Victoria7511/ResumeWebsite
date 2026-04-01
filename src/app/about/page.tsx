import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'About — TechCoach AI',
  description: 'Meet the founder and learn the story behind TechCoach AI.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium mb-5">
              About the Founder
            </span>
            <h1 className="text-4xl font-extrabold leading-tight mb-4">
              Hi, I&apos;m the person<br />behind TechCoach AI
            </h1>
            <p className="text-indigo-100 leading-relaxed text-base">
              I&apos;m an engineering student at Penn State who got tired of sending resumes into the void. So I built the career coach I wish I had — one that gives specific, personalized advice instead of generic tips.
            </p>
          </div>
          <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl bg-white">
            <Image
              src="/images/professionalphoto.jpg"
              alt="Founder professional photo"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── PITCH VIDEO ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Hear it from me directly</h2>
          <p className="text-gray-500 text-sm mb-8">Watch my 30-second pitch to understand what TechCoach AI does and who it&apos;s for.</p>
          <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-900" style={{ paddingTop: '56.25%' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/bSEJThhz_Cs"
              title="TechCoach AI pitch"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT ME ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">My story</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                I&apos;m a student in the College of Engineering at Penn State University. Like most engineering students, I spent hours applying to internships — tweaking resumes, writing cover letters, scrolling LinkedIn — and still got ghosted constantly.
              </p>
              <p>
                The problem wasn&apos;t effort. It was that nobody could tell me <em>exactly</em> what I was missing for each specific role. Career services gave the same advice to everyone. Job boards gave nothing. Even friends in industry could only help so much.
              </p>
              <p>
                So I started building TechCoach AI — an AI career coach that reads your actual resume, compares it to the actual job description, and tells you exactly what to do next. Specific skills to learn. Specific projects to build. A cover letter written for that exact company.
              </p>
              <p>
                It&apos;s the coach I wish I had when I started applying. Now I want every engineering student to have it.
              </p>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/campusinvolvement.jpeg"
                alt="Engineering Orientation Network executive board"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* About me details */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: '🎓',
                title: 'Education',
                items: ['Penn State University', 'College of Engineering', 'Expected graduation May 2026'],
              },
              {
                icon: '🏛️',
                title: 'Campus Involvement',
                items: ['Engineering Orientation Network (EON) Executive Board', 'Physics: Mechanics Group Study Facilitator', 'Society of Women in Engineering'],
              },
              {
                icon: '💡',
                title: 'Why I Built This',
                items: ['Frustrated by generic advice', 'Wanted AI-powered specificity', 'Making coaching accessible'],
              },
            ].map(card => (
              <div key={card.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="text-2xl mb-3">{card.icon}</div>
                <h3 className="font-bold text-gray-900 mb-3 text-sm">{card.title}</h3>
                <ul className="space-y-1.5">
                  {card.items.map(item => (
                    <li key={item} className="text-gray-500 text-xs flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5">▸</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Graduation photo + quote */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/highschoolgraduation.JPG"
                alt="High school graduation with grandparents"
                fill
                className="object-cover object-top"
              />
            </div>
            <div>
              <blockquote className="text-2xl font-bold text-gray-900 leading-snug mb-6">
                &ldquo;Every student deserves a coach who actually knows their situation — not just generic advice.&rdquo;
              </blockquote>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Graduation day was a milestone — but it was also when I realized how little guidance most students get when it comes to the next step. Getting into a program is celebrated. Getting your first job? You&apos;re mostly on your own.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                TechCoach AI is my attempt to change that — to give every engineering student access to the kind of specific, actionable career guidance that used to only come from having the right connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-16 px-6 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-10">What TechCoach AI stands for</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Specificity', desc: 'Generic advice fails everyone. Your resume + this job = advice that actually applies to you.' },
              { icon: '⚡', title: 'Action', desc: 'Not more information — a concrete plan you can start executing today.' },
              { icon: '🤝', title: 'Access', desc: 'Expert coaching shouldn\'t require the right connections. It should be available to every student.' },
            ].map(v => (
              <div key={v.title} className="bg-white/10 border border-white/20 rounded-2xl p-6">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-6 bg-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready to try it?</h2>
          <p className="text-gray-500 text-sm mb-6">Analyze your resume against any job description — completely free, no signup required.</p>
          <Link href="/coach" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3.5 rounded-xl transition-colors">
            Open TechCoach AI →
          </Link>
          <span className="mx-3 text-gray-300">or</span>
          <Link href="/contact" className="inline-block border border-gray-200 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-3.5 rounded-xl transition-colors">
            Get in touch
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

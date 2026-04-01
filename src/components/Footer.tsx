import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-14 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-10">

          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xs">TC</span>
              </div>
              <span className="font-bold text-white">TechCoachAI</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              AI-powered career coaching built for engineering students — personalized advice, not generic templates.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Pages</h4>
            <ul className="space-y-2.5 text-sm">
              {[['/', 'Home'], ['/about', 'About'], ['/how-it-works', 'How It Works'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">App</h4>
            <ul className="space-y-2.5 text-sm">
              {[['/coach', 'Resume Analyzer'], ['/coach', 'Cover Letter'], ['/coach', 'Mock Interview']].map(([href, label]) => (
                <li key={label}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <span>© {new Date().getFullYear()} TechCoach AI. Built by a Penn State student, for every student.</span>
          <Link href="/contact" className="text-indigo-400 hover:text-indigo-300 transition-colors">Get in touch →</Link>
        </div>
      </div>
    </footer>
  )
}

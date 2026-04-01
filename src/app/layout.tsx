import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TechCoach AI — Engineering Career Coach',
  description: 'AI-powered internship and job prep coach for engineering students. Personalized skill gap analysis, project suggestions, and cover letters.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}

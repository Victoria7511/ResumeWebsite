import { NextResponse } from 'next/server'

export async function GET() {
  const res = NextResponse.redirect('https://resume-website-coral.vercel.app/coach')
  res.cookies.set('tc_analysis_used', '', { maxAge: 0, path: '/' })
  return res
}

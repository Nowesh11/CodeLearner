import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodePath — Master Java & DSA',
  description: 'AI-powered coding practice platform. Learn Java from basics to DSA with Gemini AI feedback.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

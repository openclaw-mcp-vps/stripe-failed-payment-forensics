import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Failed Payment Forensics — Recover Lost Revenue',
  description: 'Analyze why Stripe payments fail, identify recoverable failures, and automate retry strategies to recover revenue for your SaaS or e-commerce business.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cc3cc255-746a-4d21-9883-6b4e63106689"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

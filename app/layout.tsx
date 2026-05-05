import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptVersioner — Git-like Version Control for AI Prompts',
  description: 'Branch, diff, and rollback your AI prompt templates. Track performance metrics and ship better prompts faster.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fd14a176-5e92-482f-aa96-4def5283cb04"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}

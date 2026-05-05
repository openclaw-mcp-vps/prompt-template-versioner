export default function Home() {
  const faqs = [
    {
      q: 'How is this different from storing prompts in Git?',
      a: 'PromptVersioner understands prompt semantics — it tracks token counts, model performance scores, and A/B test results alongside each version, giving you context plain Git diffs never could.'
    },
    {
      q: 'Which AI providers are supported?',
      a: 'OpenAI, Anthropic, Mistral, and any OpenAI-compatible endpoint. Run your prompt against multiple models in one click and compare outputs side-by-side.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel from your dashboard with one click. Your data is exported as JSON before the subscription ends — no lock-in.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg tracking-tight">PromptVersioner</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Git-like version control for AI prompts
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#e6edf3] leading-tight mb-5">
          Ship better prompts,<br />
          <span className="text-[#58a6ff]">faster than ever.</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto mb-8">
          Branch, diff, and rollback your AI prompt templates. Track performance metrics across models and never lose a winning prompt again.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base hover:bg-[#79b8ff] transition-colors shadow-lg"
        >
          Start for $39/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Export your data always.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {['Branch & Merge', 'Side-by-side Diffs', 'Rollback in 1 Click', 'Performance Metrics', 'Multi-model Testing', 'Team Collaboration'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-[#e6edf3] text-center mb-10">Simple, transparent pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#e6edf3] font-bold text-xl">Pro</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-0.5 rounded-full">POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-[#e6edf3]">$39</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited prompt versions',
              'Unlimited branches',
              'Side-by-side diff viewer',
              'Performance metrics dashboard',
              'OpenAI, Anthropic & Mistral',
              'Team workspace (up to 5)',
              'JSON export anytime',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-[#e6edf3] text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-[#e6edf3] font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} PromptVersioner. Built for AI engineers who ship.</p>
      </footer>
    </main>
  )
}

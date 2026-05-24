import Link from 'next/link'

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'AI Sustainability Auditor',
    description:
      'Upload your bills, invoices, menus, and marketing materials. Sustaina identifies energy waste, supplier risks, and greenwashing in your current communications — grounded in your own documents.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Cost & Savings Analysis',
    description:
      'Compare electricity, gas, and water bills month by month. Sustaina automatically flags unexpected cost spikes, identifies what is driving them, and surfaces your highest-value savings opportunities — with estimated AUD savings for each.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'ESG Report Generator',
    description:
      'Generate a source-cited ESG report draft aligned with AASB S2 and GRI standards. Every figure links back to its source document. Every data gap is clearly labelled. Ready for management review.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'Responsible Comms Studio',
    description:
      'Draft guest messages, supplier policies, website copy, and staff training content. Every output goes through a two-pass greenwashing review — so you can communicate with confidence.',
    color: 'bg-purple-50 text-purple-600',
  },
]

const painPoints = [
  {
    stat: '10–14 hrs',
    label: 'spent by hotel GMs on sustainability reporting each month',
    icon: '⏱',
  },
  {
    stat: '$8–25k',
    label: 'typical cost of an ESG consulting engagement — scoped for large operators, not you',
    icon: '$',
  },
  {
    stat: 'Growing',
    label: 'regulatory and brand pressure — AASB S2, parent-brand ESG submissions, investor scrutiny',
    icon: '⚠',
  },
]

const steps = [
  {
    step: '1',
    title: 'Upload your documents',
    description: 'Drag in utility bills, supplier invoices, menus, policies, and marketing materials. No new software or integrations needed — just the documents you already have.',
    icon: '📄',
  },
  {
    step: '2',
    title: 'Find where you\'re losing money',
    description: 'Sustaina compares your bills month by month, flags unexpected cost spikes, and identifies your top savings opportunities — with estimated AUD savings for each.',
    icon: '💰',
  },
  {
    step: '3',
    title: 'Audit your sustainability risks',
    description: 'Get a prioritised view of energy waste, water inefficiency, supplier ethics gaps, and greenwashing risks in your current communications — grounded in your own documents.',
    icon: '🔍',
  },
  {
    step: '4',
    title: 'Generate your ESG report draft',
    description: 'A source-cited sustainability report draft aligned with AASB S2 and GRI standards. Every figure links back to its source. Every data gap is clearly labelled.',
    icon: '📋',
  },
  {
    step: '5',
    title: 'Communicate responsibly',
    description: 'Draft guest-facing, supplier-facing, and staff communications. Every output goes through a two-pass greenwashing review before you see it.',
    icon: '✍️',
  },
]

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>
          AI sustainability assistant for independent hotels
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 max-w-4xl mx-auto">
          Sustainability reporting that works for hotels like yours
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Sustaina helps independent hotels audit sustainability risks, generate source-cited ESG report drafts for management review, and produce responsible communications — without a sustainability team.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="bg-brand-600 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-brand-700 transition-colors"
          >
            Start your free audit
          </Link>
          <Link
            href="/dashboard"
            className="text-gray-600 px-8 py-4 rounded-xl text-base font-semibold hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            View demo dashboard
          </Link>
        </div>
        <p className="text-sm text-gray-400 mt-4">
          No credit card required. Outputs are drafts for management review — not final assured reports.
        </p>
      </section>

      {/* Pain points */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            Independent hotels are caught in the middle
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {painPoints.map((point) => (
              <div key={point.stat} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-3xl mb-3">{point.icon}</div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{point.stat}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{point.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Four tools. One workflow.</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sustaina gives you everything an independent hotel needs to cut costs, manage sustainability risks, and communicate responsibly — without needing a specialist on staff.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white rounded-xl border border-gray-200 p-8">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Sustaina works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload the documents you already have. Sustaina does the rest — finding cost savings, flagging sustainability risks, drafting your ESG report, and checking every guest communication for greenwashing.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-0 h-0.5 bg-brand-200 z-0" />
                )}
                <div className="relative z-10 flex flex-col items-center text-center bg-white rounded-xl p-5 border border-gray-200 h-full">
                  <div className="text-2xl mb-3">{step.icon}</div>
                  <div className="w-7 h-7 bg-brand-600 text-white rounded-full flex items-center justify-center text-xs font-bold mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-brand-600 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to run your first sustainability audit?
          </h2>
          <p className="text-brand-100 text-lg mb-8 max-w-xl mx-auto">
            Upload the documents you already have. Sustaina will tell you where you stand, what you&apos;re missing, and what to do next.
          </p>
          <Link
            href="/auth/signup"
            className="inline-block bg-white text-brand-700 font-semibold px-8 py-4 rounded-xl hover:bg-brand-50 transition-colors"
          >
            Start your free audit
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand-600 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <span className="font-bold text-gray-900">Sustaina</span>
            </div>
            <p className="text-xs text-gray-500 text-center max-w-lg">
              Sustaina produces drafts for management review. Outputs are not final assured reports and do not replace auditors, qualified accountants, or legal advisors. Always engage appropriate professionals before external submission.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

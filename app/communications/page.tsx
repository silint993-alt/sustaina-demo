'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { generateCommunication } from '@/lib/ai/communications'
import { mockCommunications } from '@/lib/mock-data/communications'
import type { CommunicationType, CommunicationOutput, GreenwashingVerdict } from '@/types'

const commsTypes: { value: CommunicationType; label: string; description: string }[] = [
  {
    value: 'website_sustainability_page',
    label: 'Website sustainability page',
    description: 'Guest-facing sustainability content for your website',
  },
  {
    value: 'guest_message',
    label: 'In-room guest message',
    description: 'Card or notice for guest rooms explaining sustainability practices',
  },
  {
    value: 'supplier_code_of_conduct',
    label: 'Supplier code of conduct',
    description: 'Procurement-facing policy document for your suppliers',
  },
  {
    value: 'staff_training',
    label: 'Staff training content',
    description: 'Sustainability onboarding material for hotel staff',
  },
  {
    value: 'social_media_post',
    label: 'Social media post',
    description: 'LinkedIn or Instagram sustainability update',
  },
  {
    value: 'internal_policy',
    label: 'Internal sustainability policy',
    description: 'Energy, waste, or procurement policy for internal use',
  },
]

const verdictConfig: Record<GreenwashingVerdict, { label: string; variant: 'green' | 'yellow' | 'red'; icon: string }> = {
  Pass: { label: 'Pass — no significant issues', variant: 'green', icon: '✓' },
  'Needs Revision': { label: 'Needs revision', variant: 'yellow', icon: '!' },
  Fail: { label: 'Fail — significant issues found', variant: 'red', icon: '✗' },
}

function GWAuditPanel({ output }: { output: CommunicationOutput }) {
  const audit = output.greenwashing_audit
  const vc = verdictConfig[audit.verdict]
  const allFlags = [
    ...audit.unsupported_claims.map((f) => ({ category: 'Unsupported claim', text: f })),
    ...audit.vague_language.map((f) => ({ category: 'Vague language', text: f })),
    ...audit.misleading_scope.map((f) => ({ category: 'Misleading scope', text: f })),
    ...audit.cherry_picking.map((f) => ({ category: 'Cherry-picking', text: f })),
    ...audit.future_promises.map((f) => ({ category: 'Future promise', text: f })),
  ]

  return (
    <div className="space-y-5">
      {/* Pass 1 draft */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">1</div>
          <h3 className="text-sm font-semibold text-gray-900">First draft</h3>
          <Badge variant="gray">Pass 1 — Generation</Badge>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{output.draft}</pre>
        </div>
      </div>

      {/* Greenwashing audit */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-xs font-bold text-amber-700">2</div>
          <h3 className="text-sm font-semibold text-gray-900">Greenwashing audit</h3>
          <Badge variant="yellow">Pass 2 — Review</Badge>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className={`px-5 py-3 flex items-center gap-2 ${
            audit.verdict === 'Pass' ? 'bg-green-50' : audit.verdict === 'Needs Revision' ? 'bg-amber-50' : 'bg-red-50'
          }`}>
            <span className={`font-bold text-lg ${
              audit.verdict === 'Pass' ? 'text-green-600' : audit.verdict === 'Needs Revision' ? 'text-amber-600' : 'text-red-600'
            }`}>{vc.icon}</span>
            <span className="text-sm font-semibold text-gray-900">VERDICT: </span>
            <Badge variant={vc.variant}>{vc.label}</Badge>
          </div>

          {allFlags.length > 0 ? (
            <div className="p-5 space-y-3">
              {allFlags.map((flag, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Badge variant="yellow" className="mt-0.5 flex-shrink-0">{flag.category}</Badge>
                  <p className="text-sm text-gray-700">{flag.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5">
              <p className="text-sm text-green-700">No greenwashing issues identified in this draft.</p>
            </div>
          )}
        </div>
      </div>

      {/* Revised draft */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center text-xs font-bold text-green-700">✓</div>
          <h3 className="text-sm font-semibold text-gray-900">Revised draft</h3>
          <Badge variant="green">Greenwashing-reviewed</Badge>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-5">
          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{output.revised_draft}</pre>
        </div>
        <div className="mt-3 flex gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigator.clipboard.writeText(output.revised_draft)}
          >
            Copy revised draft
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function CommunicationsPage() {
  const [selectedType, setSelectedType] = useState<CommunicationType>('website_sustainability_page')
  const [brief, setBrief] = useState('Warm and inviting, 150 words, aimed at guests who care about sustainability.')
  const [output, setOutput] = useState<CommunicationOutput | null>(null)
  const [generating, setGenerating] = useState(false)
  const [history, setHistory] = useState<CommunicationOutput[]>(mockCommunications)

  async function handleGenerate() {
    setGenerating(true)
    const result = await generateCommunication(selectedType, brief, 'mock-hotel-001')
    setOutput(result)
    setHistory((prev) => [result, ...prev])
    setGenerating(false)
  }

  const typeInfo = commsTypes.find((t) => t.value === selectedType)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Responsible Communications Studio</h1>
        <p className="text-gray-600 mt-1 text-sm">
          Every output goes through two passes: generation, then a greenwashing and overclaiming review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generator form */}
        <div className="lg:col-span-1 space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Generate new communication</CardTitle>
            </CardHeader>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Communication type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as CommunicationType)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  {commsTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
                {typeInfo && (
                  <p className="text-xs text-gray-500 mt-1">{typeInfo.description}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Brief</label>
                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  rows={4}
                  placeholder="Describe the audience, tone, length, and any specific points to include..."
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                />
              </div>

              <Button onClick={handleGenerate} loading={generating} className="w-full">
                {generating ? 'Generating & reviewing…' : 'Generate with greenwashing check'}
              </Button>
            </div>
          </Card>

          {/* How it works */}
          <Card className="bg-blue-50 border-blue-200">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">How this works</h3>
            <ol className="text-xs text-blue-700 space-y-2">
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">1.</span>
                Sustaina generates a first draft based on your brief and hotel data.
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">2.</span>
                A second AI pass reviews the draft for unsupported claims, vague language, misleading scope, and greenwashing patterns.
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">3.</span>
                You see the original draft, all flags with explanations, and a revised version.
              </li>
              <li className="flex gap-2">
                <span className="font-bold flex-shrink-0">4.</span>
                Review before using. Your judgment replaces AI judgment.
              </li>
            </ol>
          </Card>

          {/* History */}
          {history.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent outputs</CardTitle>
              </CardHeader>
              <div className="space-y-2">
                {history.slice(0, 5).map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setOutput(h)}
                    className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <p className="text-xs font-medium text-gray-700">
                      {commsTypes.find((t) => t.value === h.output_type)?.label}
                    </p>
                    <div className="mt-1">
                      <Badge
                        variant={verdictConfig[h.greenwashing_audit.verdict].variant}
                      >
                        {h.greenwashing_audit.verdict}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Output panel */}
        <div className="lg:col-span-2">
          {output ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {commsTypes.find((t) => t.value === output.output_type)?.label}
                  </CardTitle>
                  <Badge variant={verdictConfig[output.greenwashing_audit.verdict].variant}>
                    {output.greenwashing_audit.verdict}
                  </Badge>
                </div>
              </CardHeader>
              <GWAuditPanel output={output} />
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-white rounded-xl border border-gray-200 border-dashed p-10 text-center">
              <svg className="w-12 h-12 text-gray-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-sm font-medium text-gray-500">Select a type and click generate</p>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Your draft will appear here, along with the greenwashing audit and a revised version.
              </p>
              <Button
                onClick={() => setOutput(mockCommunications[0])}
                variant="secondary"
                size="sm"
                className="mt-4"
              >
                Load example output
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800">
          <strong>Important:</strong> All outputs are drafts for management review. Review every communication against your own evidence before publishing. The greenwashing check is an AI tool, not a legal or regulatory clearance.
        </p>
      </div>
    </div>
  )
}

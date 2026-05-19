'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { mockESGReport } from '@/lib/mock-data/esg-report'
import { generateESGReport } from '@/lib/ai/reporter'
import type { ESGReportDraft, ReportSection, ReportSectionStatus } from '@/types'

const statusConfig: Record<ReportSectionStatus, { label: string; variant: 'green' | 'yellow' | 'red' }> = {
  complete: { label: 'Complete', variant: 'green' },
  partial: { label: 'Partial', variant: 'yellow' },
  missing: { label: 'Data not provided', variant: 'red' },
}

function renderMarkdown(text: string) {
  // Simple markdown-like renderer for the report content
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .split('\n')
    .map((line, i) => {
      if (line.startsWith('| ')) return line // tables handled below
      if (line.match(/^\d+\./)) return `<div class="ml-4 mb-1">${line}</div>`
      if (line.startsWith('- ')) return `<li>${line.slice(2)}</li>`
      if (line.trim() === '') return '<div class="mb-2"></div>'
      return `<p>${line}</p>`
    })
    .join('')
}

function SectionCard({ section }: { section: ReportSection }) {
  const [open, setOpen] = useState(true)
  const config = statusConfig[section.status]

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-3">
          <Badge variant={config.variant}>{config.label}</Badge>
          <h3 className="text-sm font-semibold text-gray-900">{section.title}</h3>
          {section.data_gaps.length > 0 && (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              {section.data_gaps.length} data gap{section.data_gaps.length > 1 ? 's' : ''}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-brand-600 font-medium bg-brand-50 px-2 py-0.5 rounded">
            DRAFT — For Management Review
          </span>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="px-6 pb-6 border-t border-gray-100">
          {section.status === 'missing' ? (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-red-800 mb-2">Data not provided for this section</h4>
              <div
                className="text-sm text-red-700 leading-relaxed report-content"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(section.content) }}
              />
            </div>
          ) : (
            <div
              className="mt-4 text-sm text-gray-700 leading-relaxed report-content"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(section.content) }}
            />
          )}

          {section.data_gaps.length > 0 && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h4 className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-2">Data gaps in this section</h4>
              <ul className="space-y-1">
                {section.data_gaps.map((gap, i) => (
                  <li key={i} className="text-xs text-amber-700 flex items-start gap-1.5">
                    <span className="mt-0.5">•</span>
                    {gap}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section.citations.length > 0 && (
            <div className="mt-4 border-t border-gray-100 pt-4">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sources cited in this section</h4>
              <div className="space-y-1.5">
                {section.citations.map((citation, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="text-brand-400 font-mono">[{i + 1}]</span>
                    <span>
                      <strong className="text-gray-700">{citation.source_document}</strong>
                      {citation.location && ` — ${citation.location}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function ReportPage() {
  const [report, setReport] = useState<ESGReportDraft>(mockESGReport)
  const [generating, setGenerating] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [exportConfirmed, setExportConfirmed] = useState(false)

  async function handleGenerate() {
    setGenerating(true)
    const newReport = await generateESGReport('mock-hotel-001', 'Q1 2026')
    setReport(newReport)
    setGenerating(false)
  }

  function handleExport() {
    if (!exportConfirmed) {
      setShowExportModal(true)
      return
    }
    window.print()
  }

  const completeSections = report.sections.filter((s) => s.status === 'complete').length
  const partialSections = report.sections.filter((s) => s.status === 'partial').length
  const missingSections = report.sections.filter((s) => s.status === 'missing').length

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ESG Report Draft</h1>
          <p className="text-gray-500 mt-1 text-sm">
            {report.framework} · {report.period} · Generated{' '}
            {new Date(report.generated_at).toLocaleDateString('en-AU', { dateStyle: 'medium' })}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleExport}>
            Export PDF
          </Button>
          <Button onClick={handleGenerate} loading={generating}>
            {generating ? 'Generating…' : 'Regenerate report'}
          </Button>
        </div>
      </div>

      {/* Status bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Card className="text-center py-5">
          <ScoreRing score={report.report_readiness_score} label="Readiness" size="sm" colorScheme="readiness" />
        </Card>
        <Card className="text-center py-5">
          <div className="text-3xl font-bold text-green-600">{completeSections}</div>
          <div className="text-sm font-medium text-gray-700 mt-1">Complete sections</div>
        </Card>
        <Card className="text-center py-5">
          <div className="text-3xl font-bold text-amber-600">{partialSections}</div>
          <div className="text-sm font-medium text-gray-700 mt-1">Partial sections</div>
        </Card>
        <Card className="text-center py-5">
          <div className="text-3xl font-bold text-red-500">{missingSections}</div>
          <div className="text-sm font-medium text-gray-700 mt-1">Missing data</div>
        </Card>
      </div>

      {/* Draft watermark notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8 flex items-start gap-3">
        <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-blue-900">This is a draft for management review</p>
          <p className="text-sm text-blue-700 mt-0.5">
            Review all sections before sharing externally. All numeric figures should be verified against source documents. Engage a qualified assurance provider before external submission.
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {report.sections.map((section) => (
          <SectionCard key={section.id} section={section} />
        ))}
      </div>

      {/* Export modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Review acknowledgement required</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Before exporting this report, please confirm that you have reviewed the draft and understand that it is not an assured report.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-amber-800 font-medium">
                &quot;I have reviewed this draft and accept responsibility for its content before any external use, submission, or publication.&quot;
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowExportModal(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setExportConfirmed(true)
                  setShowExportModal(false)
                  window.print()
                }}
              >
                I confirm — export draft
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

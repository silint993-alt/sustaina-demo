'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { mockAuditResult } from '@/lib/mock-data/audit-results'
import { runSustainabilityAudit } from '@/lib/ai/auditor'
import type { AuditFinding, AuditResult, RiskCategory, RiskLevel, Priority, FindingStatus } from '@/types'

const riskVariant: Record<RiskLevel, 'red' | 'yellow' | 'green'> = {
  High: 'red',
  Medium: 'yellow',
  Low: 'green',
}

const priorityVariant: Record<Priority, 'red' | 'yellow' | 'gray'> = {
  Immediate: 'red',
  'This quarter': 'yellow',
  'This year': 'gray',
}

const statusOptions: FindingStatus[] = ['Unreviewed', 'Acknowledged', 'In Progress', 'Dismissed']

const allCategories: RiskCategory[] = [
  'Energy', 'Water', 'Procurement', 'Ethics', 'Communication', 'Policy Gap', 'Waste', 'Food',
]

function FindingCard({
  finding,
  onStatusChange,
}: {
  finding: AuditFinding
  onStatusChange: (id: string, status: FindingStatus) => void
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <Badge variant={riskVariant[finding.risk_level]}>{finding.risk_level} risk</Badge>
            <Badge variant={priorityVariant[finding.priority]}>{finding.priority}</Badge>
            <Badge variant="gray">{finding.risk_category}</Badge>
          </div>
          <p className="text-sm font-semibold text-gray-900">{finding.headline}</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0 mt-0.5">
          <span className="text-xs text-gray-400">
            Confidence: {finding.confidence_level}%
          </span>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Evidence</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{finding.evidence}</p>
              <div className="mt-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-xs text-gray-400">{finding.source_document}</span>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recommended action</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{finding.suggested_action}</p>
              {finding.estimated_impact && (
                <div className="mt-3 bg-green-50 rounded-lg px-3 py-2">
                  <p className="text-xs font-semibold text-green-800 mb-0.5">Estimated impact</p>
                  <p className="text-xs text-green-700">{finding.estimated_impact}</p>
                </div>
              )}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs text-gray-500 font-medium">Status:</span>
            <div className="flex gap-2">
              {statusOptions.map((s) => (
                <button
                  key={s}
                  onClick={(e) => {
                    e.stopPropagation()
                    onStatusChange(finding.id, s)
                  }}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    finding.status === s
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-brand-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function AuditPage() {
  const [result, setResult] = useState<AuditResult>(mockAuditResult)
  const [running, setRunning] = useState(false)
  const [filterCategory, setFilterCategory] = useState<string>('All')
  const [filterRisk, setFilterRisk] = useState<string>('All')
  const [filterPriority, setFilterPriority] = useState<string>('All')

  async function handleRunAudit() {
    setRunning(true)
    const newResult = await runSustainabilityAudit('mock-hotel-001')
    setResult(newResult)
    setRunning(false)
  }

  function handleStatusChange(id: string, status: FindingStatus) {
    setResult((prev) => ({
      ...prev,
      findings: prev.findings.map((f) => (f.id === id ? { ...f, status } : f)),
    }))
  }

  const filtered = result.findings.filter((f) => {
    if (filterCategory !== 'All' && f.risk_category !== filterCategory) return false
    if (filterRisk !== 'All' && f.risk_level !== filterRisk) return false
    if (filterPriority !== 'All' && f.priority !== filterPriority) return false
    return true
  })

  const highCount = result.findings.filter((f) => f.risk_level === 'High').length
  const immediateCount = result.findings.filter((f) => f.priority === 'Immediate').length

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sustainability Audit</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Last run: {new Date(result.run_date).toLocaleString('en-AU', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        </div>
        <Button onClick={handleRunAudit} loading={running}>
          {running ? 'Running audit…' : 'Re-run audit'}
        </Button>
      </div>

      {/* Score summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total findings', value: result.findings.length, sub: 'across all categories' },
          { label: 'High risk', value: highCount, sub: 'requiring attention' },
          { label: 'Immediate priority', value: immediateCount, sub: 'actions' },
          { label: 'ESG risk score', value: result.esg_risk_score, sub: '/100' },
        ].map((stat) => (
          <Card key={stat.label} className="text-center py-5">
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm font-medium text-gray-700 mt-1">{stat.label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
          </Card>
        ))}
      </div>

      {/* Scores */}
      <Card className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-0.5">Risk scores</h3>
            <p className="text-xs text-gray-500">Based on {result.findings.length} findings from 4 uploaded documents</p>
          </div>
          <div className="flex gap-8">
            <ScoreRing score={result.esg_risk_score} label="ESG Risk" colorScheme="risk" size="sm" />
            <ScoreRing score={result.greenwashing_risk_score} label="Greenwashing Risk" colorScheme="risk" size="sm" />
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="All">All categories</option>
          {allCategories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={filterRisk}
          onChange={(e) => setFilterRisk(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="All">All risk levels</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="All">All priorities</option>
          <option value="Immediate">Immediate</option>
          <option value="This quarter">This quarter</option>
          <option value="This year">This year</option>
        </select>
        <span className="text-sm text-gray-500 self-center">
          Showing {filtered.length} of {result.findings.length} findings
        </span>
      </div>

      {/* Findings */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            No findings match your current filters.
          </div>
        ) : (
          filtered.map((finding) => (
            <FindingCard key={finding.id} finding={finding} onStatusChange={handleStatusChange} />
          ))
        )}
      </div>

      {/* Disclaimer */}
      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800">
          <strong>Important:</strong> These findings are AI-generated based on uploaded documents and should be reviewed by management before any action is taken. Confidence scores indicate AI certainty, not professional assurance.
        </p>
      </div>
    </div>
  )
}

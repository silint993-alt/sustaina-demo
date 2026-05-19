import Link from 'next/link'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { mockAuditResult } from '@/lib/mock-data/audit-results'
import { mockESGReport } from '@/lib/mock-data/esg-report'
import { headlandHotel } from '@/lib/mock-data/headland-hotel'

const priorityActions = mockAuditResult.findings
  .filter((f) => f.priority === 'Immediate')
  .slice(0, 5)

const activityFeed = [
  { id: '1', type: 'audit', description: 'Sustainability audit completed — 10 findings', time: '2 hours ago' },
  { id: '2', type: 'upload', description: 'Headland_marketing_blurb.docx uploaded', time: '2 hours ago' },
  { id: '3', type: 'upload', description: 'Headland_gas_water_Q1.pdf uploaded', time: '3 hours ago' },
  { id: '4', type: 'upload', description: 'Headland_food_invoices_Mar.pdf uploaded', time: '3 hours ago' },
  { id: '5', type: 'upload', description: 'Headland_electricity_Q1.pdf uploaded', time: '3 hours ago' },
]

const activityIcon = {
  audit: '🔍',
  upload: '📄',
  report: '📋',
  communication: '✍',
}

const statusVariant = {
  Unreviewed: 'gray' as const,
  Acknowledged: 'blue' as const,
  'In Progress': 'yellow' as const,
  Dismissed: 'gray' as const,
}

const priorityVariant = {
  Immediate: 'red' as const,
  'This quarter': 'yellow' as const,
  'This year': 'gray' as const,
}

export default function DashboardPage() {
  const esgScore = mockAuditResult.esg_risk_score
  const gwScore = mockAuditResult.greenwashing_risk_score
  const readinessScore = mockESGReport.report_readiness_score

  const missingDocs = ['Gas Bill', 'Waste Report', 'Staff Policy', 'Supplier Policy']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{headlandHotel.name}</h1>
          <p className="text-gray-500 mt-0.5 text-sm">
            {headlandHotel.location} · {headlandHotel.room_count} rooms · {headlandHotel.reporting_period}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/audit"
            className="inline-flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            View audit
          </Link>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Generate report
          </Link>
        </div>
      </div>

      {/* Scores row */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
        <div className="grid grid-cols-3 divide-x divide-gray-200">
          <div className="flex justify-center pr-8">
            <div className="text-center">
              <ScoreRing
                score={esgScore}
                label="ESG Risk Score"
                description="Higher = more risk identified"
                colorScheme="risk"
                size="lg"
              />
              <p className="text-xs text-gray-400 mt-2 max-w-[140px] mx-auto">
                Based on 10 findings across energy, water, procurement, and communications
              </p>
            </div>
          </div>
          <div className="flex justify-center px-8">
            <div className="text-center">
              <ScoreRing
                score={gwScore}
                label="Greenwashing Risk"
                description="Risk in your current marketing"
                colorScheme="risk"
                size="lg"
              />
              <p className="text-xs text-gray-400 mt-2 max-w-[140px] mx-auto">
                3 high-risk claims identified in website marketing copy
              </p>
            </div>
          </div>
          <div className="flex justify-center pl-8">
            <div className="text-center">
              <ScoreRing
                score={readinessScore}
                label="Report Readiness"
                description="Data completeness for ESG report"
                colorScheme="readiness"
                size="lg"
              />
              <p className="text-xs text-gray-400 mt-2 max-w-[140px] mx-auto">
                4 documents uploaded · 5 sections need more data
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Priority actions */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Priority actions</CardTitle>
                <Link href="/audit" className="text-xs text-brand-600 hover:underline">
                  View all findings
                </Link>
              </div>
            </CardHeader>
            <div className="space-y-3">
              {priorityActions.map((action) => (
                <div key={action.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant={priorityVariant[action.priority]}>{action.priority}</Badge>
                      <Badge variant="gray">{action.risk_category}</Badge>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{action.headline}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{action.suggested_action}</p>
                  </div>
                  <Badge variant={statusVariant[action.status]}>{action.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                href: '/documents',
                icon: '📄',
                label: 'Upload documents',
                description: '4 uploaded · 5 types missing',
                color: 'border-blue-200 bg-blue-50',
              },
              {
                href: '/report',
                icon: '📋',
                label: 'ESG report draft',
                description: '62% ready · 10 sections',
                color: 'border-green-200 bg-green-50',
              },
              {
                href: '/communications',
                icon: '✍',
                label: 'Comms Studio',
                description: 'Draft responsible content',
                color: 'border-purple-200 bg-purple-50',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl border p-5 hover:shadow-sm transition-shadow ${item.color}`}
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-600 mt-0.5">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Missing data */}
          <Card>
            <CardHeader>
              <CardTitle>Missing documents</CardTitle>
            </CardHeader>
            <p className="text-xs text-gray-500 mb-3">
              Upload these to improve your report readiness score.
            </p>
            <div className="space-y-2">
              {missingDocs.map((doc) => (
                <div key={doc} className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-gray-300 rounded flex-shrink-0" />
                  <span className="text-sm text-gray-700">{doc}</span>
                </div>
              ))}
            </div>
            <Link
              href="/documents"
              className="inline-block mt-4 text-xs text-brand-600 font-medium hover:underline"
            >
              Upload documents
            </Link>
          </Card>

          {/* Activity feed */}
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {activityFeed.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <span className="text-base">{activityIcon[item.type as keyof typeof activityIcon]}</span>
                  <div>
                    <p className="text-sm text-gray-700">{item.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Draft reminder */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <span className="text-amber-500 text-lg">⚠</span>
              <div>
                <p className="text-sm font-semibold text-amber-900">Draft outputs only</p>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  All Sustaina outputs are drafts for management review. Review before sharing externally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { runCostAnalysis } from '@/lib/ai/cost-analyzer'
import { mockCostAnalysis } from '@/lib/mock-data/billing'
import type { CostAnalysisResult, MonthlyBill, SavingsRecommendation, SavingsDifficulty } from '@/types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 })
}

function fmtNum(n: number, decimals = 0) {
  return n.toLocaleString('en-AU', { maximumFractionDigits: decimals })
}

function intensityColor(value: number, benchmark: number) {
  const ratio = value / benchmark
  if (ratio > 1.15) return 'text-red-600 font-semibold'
  if (ratio > 1.05) return 'text-amber-600 font-semibold'
  return 'text-green-600'
}

// Detect anomalies: >12% increase vs previous month, not explained by occupancy
function isAnomaly(bills: MonthlyBill[], index: number, field: 'electricity_cost' | 'gas_cost' | 'water_cost') {
  if (index === 0) return false
  const curr = bills[index]
  const prev = bills[index - 1]
  const costChange = (curr[field] - prev[field]) / prev[field]
  const occupancyChange = (curr.occupancy_pct - prev.occupancy_pct) / prev.occupancy_pct
  // Flag if cost rises >12% but occupancy didn't rise proportionally
  return costChange > 0.12 && costChange > occupancyChange + 0.05
}

// Simple CSS bar — width as % of max value in the dataset
function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-100 rounded-full h-2 min-w-[60px]">
        <div
          className={`h-2 rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-gray-500 w-8 text-right">{pct}%</span>
    </div>
  )
}

const difficultyVariant: Record<SavingsDifficulty, 'green' | 'yellow' | 'orange'> = {
  Easy: 'green',
  Medium: 'yellow',
  Hard: 'orange',
}

const categoryColors: Record<string, string> = {
  Electricity: 'bg-blue-500',
  Gas: 'bg-orange-500',
  Water: 'bg-cyan-500',
  Supplier: 'bg-green-500',
  Operations: 'bg-purple-500',
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SummaryCards({ result }: { result: CostAnalysisResult }) {
  const latestMonth = result.months[result.months.length - 1]
  const prevMonth = result.months[result.months.length - 2]
  const elecChange = ((latestMonth.electricity_cost - prevMonth.electricity_cost) / prevMonth.electricity_cost) * 100
  const totalAnnualCost = result.months.slice(-3).reduce(
    (s, m) => s + m.electricity_cost + m.gas_cost + m.water_cost, 0
  ) * 4 // annualise from Q1

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="text-center">
        <p className="text-xs text-gray-500 mb-1">Q1 2026 total spend</p>
        <p className="text-2xl font-bold text-gray-900">{fmt(result.total_quarterly_spend)}</p>
        <p className="text-xs text-gray-400 mt-1">Electricity + gas + water</p>
      </Card>
      <Card className="text-center">
        <p className="text-xs text-gray-500 mb-1">Estimated annual spend</p>
        <p className="text-2xl font-bold text-gray-900">{fmt(totalAnnualCost)}</p>
        <p className="text-xs text-gray-400 mt-1">Based on Q1 run rate</p>
      </Card>
      <Card className="text-center bg-green-50 border-green-200">
        <p className="text-xs text-green-700 mb-1">Potential annual savings</p>
        <p className="text-2xl font-bold text-green-700">{fmt(result.total_potential_saving_annual)}</p>
        <p className="text-xs text-green-600 mt-1">Across {result.recommendations.length} recommendations</p>
      </Card>
      <Card className="text-center">
        <p className="text-xs text-gray-500 mb-1">Electricity vs last month</p>
        <p className={`text-2xl font-bold ${elecChange > 0 ? 'text-red-600' : 'text-green-600'}`}>
          {elecChange > 0 ? '+' : ''}{elecChange.toFixed(1)}%
        </p>
        <p className="text-xs text-gray-400 mt-1">{latestMonth.month} vs {prevMonth.month}</p>
      </Card>
    </div>
  )
}

function CostTable({ bills }: { bills: MonthlyBill[] }) {
  const maxElec = Math.max(...bills.map((b) => b.electricity_cost))
  const maxGas = Math.max(...bills.map((b) => b.gas_cost))
  const maxWater = Math.max(...bills.map((b) => b.water_cost))
  // Electricity benchmark: ~$7/occupied room-night for boutique hotel
  const elecBenchmarkPerRoom = 7.0
  const waterBenchmarkPerRoom = 1.30 // $1.30/room-night

  return (
    <Card className="p-0 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <CardTitle>Month-by-month comparison</CardTitle>
          <p className="text-xs text-gray-500 mt-0.5">
            Bars show cost relative to the highest month in the period. Red = anomaly vs prior month.
          </p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Month</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Occupancy</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>Electricity
                </span>
              </th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 inline-block"></span>Gas
                </span>
              </th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span>Water
                </span>
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Total</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">$/room-night</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bills.map((bill, i) => {
              const total = bill.electricity_cost + bill.gas_cost + bill.water_cost
              const costPerRoom = total / bill.occupied_room_nights
              const elecAnomaly = isAnomaly(bills, i, 'electricity_cost')
              const gasAnomaly = isAnomaly(bills, i, 'gas_cost')
              const waterAnomaly = isAnomaly(bills, i, 'water_cost')
              const elecPerRoom = bill.electricity_cost / bill.occupied_room_nights

              return (
                <tr key={bill.month} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{bill.month}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{bill.occupancy_pct}%</td>
                  <td className="px-4 py-3 min-w-[200px]">
                    <div className={elecAnomaly ? 'bg-red-50 rounded-lg px-2 py-1 -mx-2' : ''}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-medium ${elecAnomaly ? 'text-red-700' : 'text-gray-900'}`}>
                          {fmt(bill.electricity_cost)}
                        </span>
                        {elecAnomaly && (
                          <span className="text-xs text-red-600 font-semibold ml-2">⚠ Spike</span>
                        )}
                      </div>
                      <Bar value={bill.electricity_cost} max={maxElec} color="bg-blue-400" />
                      <p className="text-xs text-gray-400 mt-1">{fmtNum(bill.electricity_kwh)} kWh</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 min-w-[160px]">
                    <div className={gasAnomaly ? 'bg-red-50 rounded-lg px-2 py-1 -mx-2' : ''}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-medium ${gasAnomaly ? 'text-red-700' : 'text-gray-900'}`}>
                          {fmt(bill.gas_cost)}
                        </span>
                        {gasAnomaly && <span className="text-xs text-red-600 font-semibold ml-2">⚠ Spike</span>}
                      </div>
                      <Bar value={bill.gas_cost} max={maxGas} color="bg-orange-400" />
                      <p className="text-xs text-gray-400 mt-1">{fmtNum(bill.gas_gj)} GJ</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 min-w-[160px]">
                    <div className={waterAnomaly ? 'bg-red-50 rounded-lg px-2 py-1 -mx-2' : ''}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-medium ${waterAnomaly ? 'text-red-700' : 'text-gray-900'}`}>
                          {fmt(bill.water_cost)}
                        </span>
                        {waterAnomaly && <span className="text-xs text-red-600 font-semibold ml-2">⚠ Spike</span>}
                      </div>
                      <Bar value={bill.water_cost} max={maxWater} color="bg-cyan-400" />
                      <p className="text-xs text-gray-400 mt-1">{fmtNum(bill.water_kl)} kL</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900 whitespace-nowrap">
                    {fmt(total)}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <span className={intensityColor(elecPerRoom, elecBenchmarkPerRoom)}>
                      {fmt(costPerRoom)}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 border-t-2 border-gray-200">
              <td colSpan={5} className="px-4 py-3 text-xs text-gray-500">
                $/room-night benchmark: electricity {fmt(7.0)}, water {fmt(waterBenchmarkPerRoom)} · Red = anomaly spike vs prior month
              </td>
              <td className="px-4 py-3 text-right font-bold text-gray-900">
                {fmt(bills.reduce((s, b) => s + b.electricity_cost + b.gas_cost + b.water_cost, 0))}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  )
}

function RecommendationCard({ rec, index }: { rec: SavingsRecommendation; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const dotColor = categoryColors[rec.category] ?? 'bg-gray-400'

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0 mt-0.5">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`}></span>
            <Badge variant="gray">{rec.category}</Badge>
            <Badge variant={difficultyVariant[rec.difficulty]}>{rec.difficulty}</Badge>
            <Badge variant={rec.priority === 'Immediate' ? 'red' : rec.priority === 'This quarter' ? 'yellow' : 'gray'}>
              {rec.priority}
            </Badge>
          </div>
          <p className="text-sm font-semibold text-gray-900">{rec.headline}</p>
        </div>
        <div className="flex flex-col items-end flex-shrink-0 gap-1 ml-4">
          <span className="text-base font-bold text-green-700">{fmt(rec.potential_saving_aud_annual)}</span>
          <span className="text-xs text-gray-400">potential/year</span>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform mt-1 ${expanded ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-gray-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">What we found</h4>
            <p className="text-sm text-gray-700 leading-relaxed">{rec.finding}</p>
            <p className="text-xs text-gray-400 mt-2">AI confidence: {rec.confidence_level}%</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recommended action</h4>
            <p className="text-sm text-gray-700 leading-relaxed">{rec.action}</p>
            <div className="mt-3 bg-green-50 rounded-lg px-3 py-2.5">
              <p className="text-xs font-semibold text-green-800">Estimated annual saving</p>
              <p className="text-lg font-bold text-green-700 mt-0.5">{fmt(rec.potential_saving_aud_annual)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SavingsPage() {
  const [result, setResult] = useState<CostAnalysisResult>(mockCostAnalysis)
  const [running, setRunning] = useState(false)
  const [filterCategory, setFilterCategory] = useState('All')

  async function handleRun() {
    setRunning(true)
    const fresh = await runCostAnalysis('mock-hotel-001')
    setResult(fresh)
    setRunning(false)
  }

  const categories = ['All', ...Array.from(new Set(result.recommendations.map((r) => r.category)))]
  const filtered = filterCategory === 'All'
    ? result.recommendations
    : result.recommendations.filter((r) => r.category === filterCategory)

  // Sort: Immediate first, then by saving amount
  const sorted = [...filtered].sort((a, b) => {
    const pOrder = ['Immediate', 'This quarter', 'This year']
    const pd = pOrder.indexOf(a.priority) - pOrder.indexOf(b.priority)
    if (pd !== 0) return pd
    return b.potential_saving_aud_annual - a.potential_saving_aud_annual
  })

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cost &amp; Savings Analysis</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Month-by-month bill comparison with AI-generated savings recommendations.
            Last analysed: {new Date(result.generated_at).toLocaleDateString('en-AU', { dateStyle: 'medium' })}
          </p>
        </div>
        <Button onClick={handleRun} loading={running}>
          {running ? 'Analysing…' : 'Re-run analysis'}
        </Button>
      </div>

      {/* Summary cards */}
      <div className="mb-8">
        <SummaryCards result={result} />
      </div>

      {/* Cost table */}
      <div className="mb-10">
        <CostTable bills={result.months} />
      </div>

      {/* Recommendations */}
      <div>
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Savings recommendations</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {result.recommendations.length} opportunities identified ·{' '}
              <span className="text-green-700 font-semibold">
                {fmt(result.total_potential_saving_annual)} potential annual saving
              </span>
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  filterCategory === cat
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-brand-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {sorted.map((rec, i) => (
            <RecommendationCard key={rec.id} rec={rec} index={i} />
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-800">
          <strong>Important:</strong> Savings estimates are indicative only, based on the billing data provided and industry benchmarks. Actual savings will vary. All recommendations should be reviewed by management before action is taken. Sustaina does not guarantee specific financial outcomes.
        </p>
      </div>
    </div>
  )
}

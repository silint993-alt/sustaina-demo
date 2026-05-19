'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { headlandHotel } from '@/lib/mock-data/headland-hotel'

export default function ProfilePage() {
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: headlandHotel.name,
    location: headlandHotel.location,
    room_count: String(headlandHotel.room_count),
    occupancy_pct: String(headlandHotel.occupancy_pct),
    reporting_period: headlandHotel.reporting_period,
    parent_brand: headlandHotel.parent_brand ?? '',
    currency: headlandHotel.currency,
  })

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // TODO: save to Supabase hotels table
    await new Promise((resolve) => setTimeout(resolve, 800))
    setLoading(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Hotel Profile</h1>
        <p className="text-gray-600 mt-1">
          This information is used to contextualise your audit, ESG report, and communications.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Property details</CardTitle>
          </CardHeader>
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Hotel name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full address</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Number of rooms</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={form.room_count}
                  onChange={(e) => setForm({ ...form, room_count: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Annual average occupancy (%)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  max={100}
                  value={form.occupancy_pct}
                  onChange={(e) => setForm({ ...form, occupancy_pct: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reporting information</CardTitle>
          </CardHeader>
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Reporting period</label>
                <input
                  type="text"
                  required
                  value={form.reporting_period}
                  onChange={(e) => setForm({ ...form, reporting_period: e.target.value })}
                  placeholder="e.g. Q1 2026 (January–March)"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Parent brand / soft brand (if applicable)
                </label>
                <input
                  type="text"
                  value={form.parent_brand}
                  onChange={(e) => setForm({ ...form, parent_brand: e.target.value })}
                  placeholder="e.g. Marriott, Accor, independent"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Currency</label>
                <select
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                >
                  <option value="AUD">AUD — Australian Dollar</option>
                  <option value="NZD">NZD — New Zealand Dollar</option>
                  <option value="SGD">SGD — Singapore Dollar</option>
                  <option value="USD">USD — US Dollar</option>
                  <option value="GBP">GBP — British Pound</option>
                  <option value="EUR">EUR — Euro</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
            Back to dashboard
          </Link>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-sm text-green-600 font-medium">Saved successfully</span>
            )}
            <Button type="submit" loading={loading}>
              Save profile
            </Button>
          </div>
        </div>
      </form>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-blue-900 mb-1">What happens next?</h3>
        <p className="text-sm text-blue-700">
          Once your profile is saved, upload your utility bills, supplier invoices, menus, and marketing materials in the{' '}
          <Link href="/documents" className="underline font-medium">Documents</Link> section. Sustaina will use these to run your sustainability audit.
        </p>
      </div>
    </div>
  )
}

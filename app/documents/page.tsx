'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CategoryBadge, docTypeOptions } from '@/components/documents/CategoryBadge'
import type { DocumentType, HotelDocument } from '@/types'

const recommendedDocs: { type: DocumentType; description: string }[] = [
  { type: 'electricity_bill', description: 'Preferably 12 months of bills' },
  { type: 'gas_bill', description: 'If the property uses gas' },
  { type: 'water_bill', description: 'Preferably 12 months' },
  { type: 'supplier_invoice', description: 'Food & beverage, linen, cleaning' },
  { type: 'menu', description: 'Current restaurant or F&B menu' },
  { type: 'marketing_material', description: 'Sustainability page, about-us text' },
  { type: 'staff_policy', description: 'Staff handbook or code of conduct' },
  { type: 'supplier_policy', description: 'Procurement or supplier code of conduct' },
  { type: 'waste_report', description: 'Waste contractor diversion report' },
]

const mockDocs: HotelDocument[] = [
  {
    id: 'doc-001',
    hotel_id: 'mock-hotel-001',
    file_name: 'Headland_electricity_Q1.pdf',
    file_url: '#',
    doc_type: 'electricity_bill',
    upload_date: '2026-04-01T09:00:00Z',
    extraction_status: 'complete',
    analysis_status: 'complete',
  },
  {
    id: 'doc-002',
    hotel_id: 'mock-hotel-001',
    file_name: 'Headland_food_invoices_Mar.pdf',
    file_url: '#',
    doc_type: 'supplier_invoice',
    upload_date: '2026-04-01T09:05:00Z',
    extraction_status: 'complete',
    analysis_status: 'complete',
  },
  {
    id: 'doc-003',
    hotel_id: 'mock-hotel-001',
    file_name: 'Headland_gas_water_Q1.pdf',
    file_url: '#',
    doc_type: 'water_bill',
    upload_date: '2026-04-01T09:10:00Z',
    extraction_status: 'complete',
    analysis_status: 'complete',
  },
  {
    id: 'doc-004',
    hotel_id: 'mock-hotel-001',
    file_name: 'Headland_marketing_blurb.docx',
    file_url: '#',
    doc_type: 'marketing_material',
    upload_date: '2026-04-01T09:15:00Z',
    extraction_status: 'complete',
    analysis_status: 'complete',
  },
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<HotelDocument[]>(mockDocs)
  const [pendingFile, setPendingFile] = useState<File | null>(null)
  const [pendingType, setPendingType] = useState<DocumentType>('electricity_bill')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const uploadedTypes = new Set(documents.map((d) => d.doc_type))
  const missingTypes = recommendedDocs.filter((r) => !uploadedTypes.has(r.type))

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) setPendingFile(file)
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setPendingFile(file)
  }

  async function handleUpload() {
    if (!pendingFile) return
    setUploading(true)
    // TODO: Upload to Supabase Storage and create documents table row
    await new Promise((resolve) => setTimeout(resolve, 1200))
    const newDoc: HotelDocument = {
      id: `doc-${Date.now()}`,
      hotel_id: 'mock-hotel-001',
      file_name: pendingFile.name,
      file_url: '#',
      doc_type: pendingType,
      upload_date: new Date().toISOString(),
      extraction_status: 'pending',
      analysis_status: 'pending',
    }
    setDocuments((prev) => [newDoc, ...prev])
    setPendingFile(null)
    setUploading(false)
  }

  function handleDelete(id: string) {
    setDocuments((prev) => prev.filter((d) => d.id !== id))
  }

  const statusBadge = (status: string) => {
    if (status === 'complete') return <Badge variant="green">Complete</Badge>
    if (status === 'processing') return <Badge variant="blue">Processing</Badge>
    if (status === 'error') return <Badge variant="red">Error</Badge>
    return <Badge variant="gray">Pending</Badge>
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
        <p className="text-gray-600 mt-1">
          Upload your hotel&apos;s utility bills, invoices, menus, policies, and marketing materials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload area */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload a document</CardTitle>
            </CardHeader>
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
                dragging ? 'border-brand-400 bg-brand-50' : 'border-gray-300 hover:border-brand-400 hover:bg-gray-50'
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInput.current?.click()}
            >
              <input
                ref={fileInput}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={handleFileSelect}
              />
              {pendingFile ? (
                <div>
                  <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{pendingFile.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{(pendingFile.size / 1024).toFixed(0)} KB</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setPendingFile(null) }}
                    className="text-xs text-red-500 mt-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm font-medium text-gray-700">Drag a file here or click to browse</p>
                  <p className="text-xs text-gray-500 mt-1">PDF, Word, JPG, PNG — up to 20 MB</p>
                </div>
              )}
            </div>

            {pendingFile && (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Document type</label>
                  <select
                    value={pendingType}
                    onChange={(e) => setPendingType(e.target.value as DocumentType)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  >
                    {docTypeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <Button onClick={handleUpload} loading={uploading} className="w-full">
                  Upload document
                </Button>
              </div>
            )}
          </Card>

          {/* Document list */}
          <Card className="p-0 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">Uploaded documents ({documents.length})</h3>
            </div>
            {documents.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-gray-500">
                No documents uploaded yet. Upload your first document above.
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {documents.map((doc) => (
                  <div key={doc.id} className="px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <svg className="w-8 h-8 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{doc.file_name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <CategoryBadge docType={doc.doc_type} />
                          <span className="text-xs text-gray-400">{formatDate(doc.upload_date)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {statusBadge(doc.analysis_status)}
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Missing data checklist */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Missing documents</CardTitle>
            </CardHeader>
            {missingTypes.length === 0 ? (
              <p className="text-sm text-green-600 font-medium">All recommended documents uploaded.</p>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-gray-500 mb-3">
                  Upload these to improve your audit coverage and ESG report completeness.
                </p>
                {missingTypes.map((item) => (
                  <div key={item.type} className="flex items-start gap-2">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        {docTypeOptions.find((o) => o.value === item.type)?.label}
                      </p>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

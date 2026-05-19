import type { ESGReportDraft } from '@/types'
import { mockESGReport } from '@/lib/mock-data/esg-report'

// TODO: Replace with OpenAI API call + RAG pipeline
// Prompt: see /lib/prompts/reporter-prompt.ts
// Pipeline: structured data + standards retrieval → section-by-section generation → citation annotation
export async function generateESGReport(
  _hotelId: string,
  _period: string
): Promise<ESGReportDraft> {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  return {
    ...mockESGReport,
    generated_at: new Date().toISOString(),
    status: 'draft',
  }
}

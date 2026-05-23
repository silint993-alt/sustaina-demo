import type { CostAnalysisResult } from '@/types'
import { mockCostAnalysis } from '@/lib/mock-data/billing'

// TODO: Replace with OpenAI API call
// Pipeline:
//   1. Extract structured figures from uploaded utility bills (kWh, GJ, kL, cost, dates)
//   2. Normalise by occupied room-nights from hotel profile
//   3. Detect anomalies (month-on-month change > 10% not explained by occupancy)
//   4. Generate savings recommendations grounded in the figures
// Prompt: see /lib/prompts/cost-analyzer-prompt.ts
export async function runCostAnalysis(_hotelId: string): Promise<CostAnalysisResult> {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return {
    ...mockCostAnalysis,
    generated_at: new Date().toISOString(),
  }
}

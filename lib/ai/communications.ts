import type { CommunicationOutput, CommunicationType } from '@/types'
import { mockCommunications } from '@/lib/mock-data/communications'

// TODO: Replace with two-pass OpenAI API calls
// Pass 1 prompt: see /lib/prompts/communications-prompt.ts
// Pass 2 prompt: see /lib/prompts/greenwashing-prompt.ts
export async function generateCommunication(
  type: CommunicationType,
  _brief: string,
  _hotelId: string
): Promise<CommunicationOutput> {
  await new Promise((resolve) => setTimeout(resolve, 2500))

  const match = mockCommunications.find((c) => c.output_type === type)
  if (match) {
    return { ...match, id: `comm-${Date.now()}`, created_at: new Date().toISOString() }
  }

  // Default to first mock if no type match
  return { ...mockCommunications[0], id: `comm-${Date.now()}`, created_at: new Date().toISOString() }
}

import type { CommunicationOutput } from '@/types'

export const mockCommunications: CommunicationOutput[] = [
  {
    id: 'comm-001',
    hotel_id: 'mock-hotel-001',
    output_type: 'website_sustainability_page',
    brief: 'Warm and inviting sustainability page for guests, 150 words, emphasising local sourcing and energy efforts.',
    draft: `At The Headland, we believe the most beautiful places on earth are worth protecting.

We're proud to be the most eco-friendly hotel on the East Coast — committed to sustainable practices that preserve the natural beauty of Byron Bay for generations to come.

Our green initiatives include:
• 100% eco-friendly cleaning products
• We compost all food waste from our restaurant kitchen
• We source our produce sustainably from local farmers
• We aim to be net zero by 2030

We're deeply committed to the environment and to giving back to our community. Stay with us and be part of the change — because every green choice matters.`,
    greenwashing_audit: {
      unsupported_claims: [
        '"Most eco-friendly hotel on the East Coast" — no benchmark, certification, or third-party assessment supports this comparative claim.',
        '"100% eco-friendly cleaning products" — no certification or product list provided to support this.',
        '"We source our produce sustainably" — vague; no definition of "sustainably" or supplier evidence provided.',
      ],
      vague_language: [
        '"Eco-friendly" used 3 times without definition.',
        '"Sustainable practices" — not defined.',
        '"Green initiatives" — undefined category.',
        '"Every green choice matters" — marketing filler with no substance.',
      ],
      misleading_scope: [
        '"Committed to sustainable practices that preserve Byron Bay" implies whole-operation sustainability across all aspects of the business.',
      ],
      cherry_picking: [
        'Composting is presented as a sustainability highlight but energy use (above benchmark) is not mentioned.',
      ],
      future_promises: [
        '"We aim to be net zero by 2030" — no baseline, no reduction pathway, no offset methodology disclosed. Presenting this as a near-commitment without substantiation is a greenwashing risk.',
      ],
      verdict: 'Fail',
    },
    revised_draft: `At The Headland, we're working to reduce our environmental impact — and to be open about both our progress and our challenges.

Here's what we're doing right now:

• We compost all food waste from our restaurant kitchen, diverting organic waste from landfill.
• We source approximately 60% of our produce from regional NSW suppliers within 100 km of the property — supporting local growers and reducing food transport kilometres.
• We monitor our energy and water use quarterly and are actively investigating efficiency improvements.
• We are reviewing our cleaning products to transition to certified low-impact alternatives.

We are at the beginning of our sustainability journey, not the end. We publish our quarterly sustainability data so you can see where we stand — not just where we aspire to be.

*This page was last reviewed April 2026. Our Q1 2026 sustainability data is available on request.*`,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: 'comm-002',
    hotel_id: 'mock-hotel-001',
    output_type: 'guest_message',
    brief: 'In-room card for guests explaining sustainability practices, concise and welcoming.',
    draft: `Welcome to The Headland — where sustainability meets luxury.

As a guest, you're already helping us protect Byron Bay's stunning environment. Every stay supports our commitment to responsible tourism.

Our sustainability practices:
• We use green energy throughout the property
• Our linen programme is fully sustainable
• We're carbon neutral and working towards net zero

Please join us by reusing towels, turning off lights, and enjoying our locally sourced menu.

Thank you for choosing a hotel that cares.`,
    greenwashing_audit: {
      unsupported_claims: [
        '"We use green energy throughout the property" — no renewable energy contract identified in billing data.',
        '"Our linen programme is fully sustainable" — no linen supplier documentation or certification provided.',
        '"We\'re carbon neutral" — no methodology, offset quality, or certification provided. This is a direct false claim based on available data.',
      ],
      vague_language: [
        '"Green energy" — not defined; no certificate of supply.',
        '"Fully sustainable linen programme" — undefined.',
        '"Responsible tourism" — undefined.',
      ],
      misleading_scope: [
        '"Carbon neutral" claim covers the entire property with no scope or methodology disclosure.',
      ],
      cherry_picking: [],
      future_promises: [],
      verdict: 'Fail',
    },
    revised_draft: `Welcome to The Headland.

We're making genuine efforts to reduce our environmental impact — here's what that looks like during your stay:

• Our restaurant composts all food waste from the kitchen.
• Around 60% of your meals come from regional NSW farms within 100 km of Byron Bay.
• We're monitoring our energy and water use to find improvements — and we'll share those results openly.

You can help too: reusing your towel saves water and energy. Turning off lights and air conditioning when you leave your room makes a real difference.

We're honest that we have more work to do. Thank you for staying with us while we do it.

*Questions about our sustainability practices? Ask at reception.*`,
    created_at: '2026-04-01T12:15:00Z',
  },
  {
    id: 'comm-003',
    hotel_id: 'mock-hotel-001',
    output_type: 'supplier_code_of_conduct',
    brief: 'Supplier code of conduct covering environmental responsibility, ethics, and right to audit.',
    draft: `THE HEADLAND BOUTIQUE HOTEL — SUPPLIER CODE OF CONDUCT

Effective date: April 2026

We expect all suppliers to The Headland Boutique Hotel to meet the following minimum standards:

1. ENVIRONMENTAL RESPONSIBILITY
Suppliers must operate in compliance with all applicable environmental laws and regulations. We encourage suppliers to measure, manage, and report their environmental impact and to work towards reducing their carbon footprint.

2. LABOUR AND HUMAN RIGHTS
Suppliers must not use forced labour, child labour, or any form of modern slavery. Workers must be paid at least the legal minimum wage and must not be required to work excessive hours without consent and fair compensation.

3. ETHICS AND ANTI-CORRUPTION
Suppliers must conduct business with integrity. Bribery, corruption, and fraudulent practices are not acceptable.

4. RIGHT TO AUDIT
The Headland reserves the right to request documentary evidence of compliance with this Code at any time. Suppliers who cannot demonstrate compliance may be removed from our approved supplier list.

5. REPORTING
Suppliers are encouraged to share their own sustainability policies, certifications, and performance data with The Headland annually.

By continuing to supply The Headland Boutique Hotel, suppliers acknowledge and agree to comply with this Code.

For questions, contact: [GM name and contact details]`,
    greenwashing_audit: {
      unsupported_claims: [],
      vague_language: [
        '"Work towards reducing their carbon footprint" is aspirational and unquantified. Consider adding a request for a baseline disclosure.',
      ],
      misleading_scope: [],
      cherry_picking: [],
      future_promises: [],
      verdict: 'Pass',
    },
    revised_draft: `THE HEADLAND BOUTIQUE HOTEL — SUPPLIER CODE OF CONDUCT

Effective date: April 2026
Review date: April 2027

We expect all suppliers to The Headland Boutique Hotel to meet the following minimum standards. This Code applies to all goods and services suppliers regardless of contract value.

1. ENVIRONMENTAL RESPONSIBILITY
Suppliers must comply with all applicable environmental laws. We ask suppliers to disclose any environmental certifications or policies they hold, and to work towards measuring and reducing their environmental impact. Suppliers are encouraged to share a baseline environmental disclosure with us annually.

2. LABOUR AND HUMAN RIGHTS
Suppliers must not use forced labour, child labour, or any form of modern slavery as defined under the Modern Slavery Act 2018 (Cth). Workers must receive at least the legal minimum wage, safe working conditions, and freedom of association.

3. ETHICS AND ANTI-CORRUPTION
Suppliers must conduct business with integrity. Bribery, corruption, and fraudulent practices are not acceptable in any form.

4. RIGHT TO AUDIT
The Headland reserves the right to request documentary evidence of compliance with this Code at any time and with reasonable notice. Suppliers who cannot demonstrate compliance may be removed from our approved supplier list.

5. ANNUAL DISCLOSURE
We request that suppliers provide, on an annual basis: a copy of their environmental or sustainability policy (or a written statement confirming they do not yet have one), any relevant third-party certifications, and confirmation of compliance with this Code.

By continuing to supply The Headland Boutique Hotel, suppliers acknowledge and agree to comply with this Code of Conduct.

For questions, contact: [GM name], The Headland Boutique Hotel, 12 Lighthouse Rd, Byron Bay NSW 2481`,
    created_at: '2026-04-01T12:30:00Z',
  },
]

import type { AuditResult, AuditFinding } from '@/types'

export const mockAuditFindings: AuditFinding[] = [
  {
    id: 'finding-001',
    risk_category: 'Energy',
    headline: 'Unexplained 18% electricity spike in February',
    evidence:
      'February consumption recorded at 52,400 kWh versus 44,200 kWh in January and 45,400 kWh in March, despite similar reported occupancy across all three months.',
    source_document: 'Headland_electricity_Q1.pdf',
    risk_level: 'High',
    suggested_action:
      'Audit HVAC scheduling for February. Check if a fault occurred in heating/cooling controls or if a high-energy event (e.g., a large conference) drove the spike. Install sub-metering on HVAC circuits.',
    estimated_impact: 'Potential AUD $1,800 savings per quarter if fault resolved; ~4.2 tCO₂e avoided annually.',
    priority: 'Immediate',
    confidence_level: 88,
    status: 'Unreviewed',
  },
  {
    id: 'finding-002',
    risk_category: 'Energy',
    headline: 'No evidence of renewable electricity supply contract',
    evidence:
      'Q1 electricity bills show a standard grid tariff with no GreenPower premium or renewable supply endorsement noted.',
    source_document: 'Headland_electricity_Q1.pdf',
    risk_level: 'Medium',
    suggested_action:
      'Request a GreenPower-accredited tariff from your electricity retailer. This typically costs an additional AUD $0.02–0.05/kWh and can be used to support Scope 2 emissions claims.',
    estimated_impact: 'Enables Scope 2 market-based accounting; supports parent-brand ESG submission.',
    priority: 'This quarter',
    confidence_level: 92,
    status: 'Unreviewed',
  },
  {
    id: 'finding-003',
    risk_category: 'Procurement',
    headline: 'One supplier with no public sustainability disclosures',
    evidence:
      'Frozen-goods supplier (Metro Provisions Pty Ltd, interstate) has no public sustainability policy, no third-party certifications, and no ESG disclosure found via web search at time of analysis.',
    source_document: 'Headland_food_invoices_Mar.pdf',
    risk_level: 'High',
    suggested_action:
      'Send a supplier sustainability questionnaire to Metro Provisions. Request their environmental policy and any certifications. If they cannot provide documentation within 60 days, consider sourcing alternatives.',
    estimated_impact: 'Reduces supply chain ethics risk; supports Scope 3 supplier engagement evidence.',
    priority: 'This quarter',
    confidence_level: 75,
    status: 'Unreviewed',
  },
  {
    id: 'finding-004',
    risk_category: 'Communication',
    headline: 'Unsupported comparative claim: "most sustainable hotel on the East Coast"',
    evidence:
      'Website about-us page states: "The Headland is proud to be the most sustainable hotel on the East Coast." No benchmark, certification, or third-party assessment supports this claim.',
    source_document: 'Headland_marketing_blurb.docx',
    risk_level: 'High',
    suggested_action:
      'Remove or replace this claim immediately. Replace with a specific, evidenced statement such as: "We are working to reduce our environmental impact — see our sustainability page for current figures." This reduces ACCC greenwashing exposure.',
    estimated_impact: 'Reduces regulatory and reputational risk; ACCC has pursued similar claims in recent enforcement actions.',
    priority: 'Immediate',
    confidence_level: 97,
    status: 'Unreviewed',
  },
  {
    id: 'finding-005',
    risk_category: 'Communication',
    headline: 'Vague "eco-friendly" language without supporting evidence',
    evidence:
      'Marketing copy uses "eco-friendly" four times across the about-us and booking pages without defining what this means or linking to any evidence.',
    source_document: 'Headland_marketing_blurb.docx',
    risk_level: 'Medium',
    suggested_action:
      'Replace generic "eco-friendly" with specific claims backed by your uploaded data. For example: "We compost all food waste from our restaurant kitchen and source 60% of produce from regional NSW suppliers."',
    estimated_impact: 'Reduces greenwashing risk; builds guest trust through specificity.',
    priority: 'This quarter',
    confidence_level: 94,
    status: 'Unreviewed',
  },
  {
    id: 'finding-006',
    risk_category: 'Communication',
    headline: 'Net-zero aspiration presented as a commitment without methodology',
    evidence:
      'Marketing page states: "We aim to be net zero by 2030." No methodology, baseline, interim targets, or offset strategy is disclosed.',
    source_document: 'Headland_marketing_blurb.docx',
    risk_level: 'High',
    suggested_action:
      'Either remove the 2030 net-zero claim or supplement it with: a measured emissions baseline, a reduction pathway, and disclosure of any intended offset approach. ACCC guidance requires substantiation for net-zero claims.',
    estimated_impact: 'Reduces ACCC and reputational risk significantly.',
    priority: 'Immediate',
    confidence_level: 96,
    status: 'Unreviewed',
  },
  {
    id: 'finding-007',
    risk_category: 'Water',
    headline: 'Water intensity of 30 kL per occupied room-night is above industry benchmark',
    evidence:
      'Q1 total water usage: 2,400 kL. Occupied room-nights in Q1: approximately 5,040 (80 rooms × 91 days × 70% occupancy). This gives 0.48 kL/room-night. Industry benchmark for a boutique hotel with F&B is 0.30–0.40 kL/room-night.',
    source_document: 'Headland_gas_water_Q1.pdf',
    risk_level: 'Medium',
    suggested_action:
      'Conduct a water audit. Check for leaks in irrigation, kitchen, and laundry. Evaluate aerator fittings on guest bathroom taps and showerheads. Target a 15% reduction in 12 months.',
    estimated_impact: 'Est. AUD $900–1,400 water cost saving per year; 360 kL annual reduction at 15%.',
    priority: 'This quarter',
    confidence_level: 82,
    status: 'Unreviewed',
  },
  {
    id: 'finding-008',
    risk_category: 'Policy Gap',
    headline: 'No supplier code of conduct found in uploaded documents',
    evidence:
      'No supplier code of conduct or procurement policy document was uploaded or referenced in any uploaded document. Parent-brand ESG template typically requires this.',
    source_document: 'No document — gap identified',
    risk_level: 'Medium',
    suggested_action:
      'Draft a supplier code of conduct covering minimum requirements: no modern slavery, environmental responsibility, right to audit. Sustaina\'s Communications Studio can produce a draft for your review.',
    estimated_impact: 'Required for parent-brand ESG submission; reduces Scope 3 ethics exposure.',
    priority: 'This quarter',
    confidence_level: 90,
    status: 'Unreviewed',
  },
  {
    id: 'finding-009',
    risk_category: 'Food',
    headline: 'One high-volume supplier is interstate with no local sourcing alternative evaluated',
    evidence:
      'Metro Provisions (frozen goods) accounts for approximately 22% of food spend in March. No local equivalent appears to have been evaluated.',
    source_document: 'Headland_food_invoices_Mar.pdf',
    risk_level: 'Low',
    suggested_action:
      'Identify local or regional alternatives for top 3 frozen-goods categories. Even partial substitution improves local sourcing percentage and supports parent-brand reporting.',
    estimated_impact: 'Qualitative: supports local sourcing narrative; potential transport emissions reduction.',
    priority: 'This year',
    confidence_level: 68,
    status: 'Unreviewed',
  },
  {
    id: 'finding-010',
    risk_category: 'Policy Gap',
    headline: 'No food waste tracking or waste contractor report available',
    evidence:
      'No waste data, food waste log, or waste contractor report was found in uploaded documents. This is a data gap for ESG reporting and parent-brand submission.',
    source_document: 'No document — gap identified',
    risk_level: 'Low',
    suggested_action:
      'Begin a simple food waste log in the kitchen (paper or spreadsheet) recording daily pre-consumer waste by category. Request a waste diversion summary from your waste contractor.',
    estimated_impact: 'Enables waste section in ESG report; shows improving practices over time.',
    priority: 'This quarter',
    confidence_level: 85,
    status: 'Unreviewed',
  },
]

export const mockAuditResult: AuditResult = {
  id: 'audit-result-001',
  hotel_id: 'mock-hotel-001',
  run_date: '2026-04-01T10:30:00Z',
  findings: mockAuditFindings,
  esg_risk_score: 58,
  greenwashing_risk_score: 72,
}

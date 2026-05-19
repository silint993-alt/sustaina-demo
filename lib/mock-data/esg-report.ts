import type { ESGReportDraft, ReportSection } from '@/types'

export const mockReportSections: ReportSection[] = [
  {
    id: 'section-01',
    title: 'Executive Summary',
    content: `The Headland Boutique Hotel (Byron Bay, NSW) presents this sustainability report draft for the reporting period January–March 2026 (Q1 2026). The property comprises 80 guest rooms and operated at an average occupancy of 70% during this period, generating approximately 5,040 occupied room-nights.

Total Scope 1 and Scope 2 greenhouse gas emissions for Q1 2026 are estimated at 89.4 tCO₂e, of which Scope 2 electricity emissions represent the largest component (78.4 tCO₂e). Water consumption was 2,400 kL, equivalent to 0.48 kL per occupied room-night. Sixty percent of food and beverage purchases by spend originated from regional NSW suppliers within 100 km of the property.

Three high-priority sustainability risks were identified: an unexplained electricity consumption spike in February 2026, unsupported sustainability claims in current guest-facing marketing materials, and the absence of a documented supplier code of conduct.

This report is a draft prepared for management review. It is not an assured report. All figures should be confirmed by management before external publication or submission.`,
    citations: [
      { source_document: 'Headland_electricity_Q1.pdf', location: 'Account summary, totals row' },
      { source_document: 'Headland_gas_water_Q1.pdf', location: 'Water usage statement, Q1 total' },
      { source_document: 'Headland_food_invoices_Mar.pdf', location: 'Supplier address data, all invoices' },
    ],
    data_gaps: [],
    status: 'complete',
  },
  {
    id: 'section-02',
    title: 'Hotel Profile',
    content: `**Property name:** The Headland Boutique Hotel
**Address:** 12 Lighthouse Rd, Byron Bay NSW 2481
**Room count:** 80 guest rooms
**Reporting period:** 1 January 2026 – 31 March 2026 (Q1 2026)
**Reporting currency:** AUD
**Parent brand affiliation:** Soft brand collection (quarterly ESG submission required)
**Annual average occupancy:** 70% (applied to Q1 estimate; actual monthly figures not separately provided)

**Operational scope:** This report covers the hotel's main building, all guest rooms, restaurant, bar, kitchen, and common areas. It does not cover tenant-operated spaces (if any) or the GM's personal transport.

**Reporting framework alignment:** This draft is structured to support the requirements of AASB S2 (Climate-related Financial Disclosures) and is aligned with GRI Universal Standards for the hospitality sector. Parent-brand ESG submission requirements have been used as an additional structural reference.`,
    citations: [
      { source_document: 'Headland_electricity_Q1.pdf', location: 'Account name and address' },
    ],
    data_gaps: ['Monthly occupancy breakdown not provided — Q1 estimate uses annual average of 70%.'],
    status: 'partial',
  },
  {
    id: 'section-03',
    title: 'Governance and Responsibility',
    content: `Oversight of sustainability at The Headland is currently assigned to the General Manager, who reports directly to the property owner. No dedicated sustainability officer or sustainability committee has been established.

The hotel is a member of a soft brand collection that requires quarterly ESG data submission. This report is intended to support that submission.

**Note:** The governance structure described above is based on the hotel profile provided at setup. No staff handbook, governance policy, or organisational chart was uploaded for this reporting period. This section should be reviewed and expanded by management before external use.`,
    citations: [],
    data_gaps: [
      'No staff handbook or governance policy uploaded — governance structure is based on GM-supplied profile information only.',
      'No board or ownership sustainability oversight policy provided.',
    ],
    status: 'partial',
  },
  {
    id: 'section-04',
    title: 'Environmental Performance Overview',
    content: `**Q1 2026 Environmental Summary**

| Indicator | Q1 2026 | Per occupied room-night | Status |
|---|---|---|---|
| Scope 2 electricity emissions | 78.4 tCO₂e | 15.6 kgCO₂e | Data provided |
| Scope 1 gas emissions | 11.0 tCO₂e | 2.2 kgCO₂e | Data provided |
| Water consumption | 2,400 kL | 0.48 kL | Data provided |
| Waste to landfill | Not measured | — | Data not provided |
| Food waste | Not measured | — | Data not provided |

Scope 2 electricity emissions dominate the property's known emissions footprint. The unexplained February electricity spike (18% above comparable months) has been included in the totals but is flagged as requiring investigation.`,
    citations: [
      { source_document: 'Headland_electricity_Q1.pdf', location: 'Total consumption: 142,000 kWh' },
      { source_document: 'Headland_gas_water_Q1.pdf', location: 'Gas: 1,200 GJ; Water: 2,400 kL' },
      { source_document: 'Australian National Greenhouse Accounts Factors 2025', location: 'Electricity emissions factor: 0.552 kgCO₂e/kWh (NSW grid)' },
    ],
    data_gaps: [
      'No waste contractor data provided — waste and food waste rows cannot be populated.',
      'Scope 3 supply chain emissions not calculated — supplier invoice data insufficient for full Scope 3.',
    ],
    status: 'partial',
  },
  {
    id: 'section-05',
    title: 'Energy and Water Use',
    content: `**Electricity (Scope 2)**
Total Q1 2026 electricity consumption: 142,000 kWh [Source: Headland_electricity_Q1.pdf]
Emissions factor applied: 0.552 kgCO₂e/kWh (NSW grid, Australian National Greenhouse Accounts 2025)
Scope 2 emissions: **78.4 tCO₂e** (location-based)

Monthly breakdown:
- January: 44,200 kWh
- February: 52,400 kWh (+18.5% vs January — anomaly flagged)
- March: 45,400 kWh

Intensity: 28.2 kWh per occupied room-night (Q1 average)

**Gas (Scope 1)**
Total Q1 2026 gas consumption: 1,200 GJ [Source: Headland_gas_water_Q1.pdf]
Converting to kWh: 333,333 kWh equivalent
Emissions factor applied: 0.0330 kgCO₂e/MJ (natural gas, ANG Factors 2025)
Scope 1 gas emissions: **11.0 tCO₂e**

**Water**
Total Q1 2026 water consumption: 2,400 kL [Source: Headland_gas_water_Q1.pdf]
Intensity: 0.48 kL per occupied room-night
Industry benchmark (boutique hotel with F&B): 0.30–0.40 kL per occupied room-night
Status: **Above benchmark — investigation recommended**

**Renewables**
No renewable electricity tariff or on-site generation was identified in the billing data. The Scope 2 figure above is therefore on a location-based methodology only. A market-based figure cannot be calculated without a renewable energy certificate or GreenPower endorsement.`,
    citations: [
      { source_document: 'Headland_electricity_Q1.pdf', location: 'Monthly consumption table, pp. 1–2' },
      { source_document: 'Headland_gas_water_Q1.pdf', location: 'Gas statement: 1,200 GJ, Water statement: 2,400 kL' },
      { source_document: 'Australian National Greenhouse Accounts Factors 2025', location: 'Table 3: Electricity; Table 1: Stationary energy — natural gas' },
    ],
    data_gaps: ['No renewable energy contract or GreenPower certificate provided.'],
    status: 'complete',
  },
  {
    id: 'section-06',
    title: 'Procurement and Supplier Responsibility',
    content: `**Local sourcing**
Of the food and beverage supplier invoices reviewed for March 2026, 60% of total spend originated from suppliers with registered addresses within 100 km of the property in regional NSW. [Source: Headland_food_invoices_Mar.pdf]

Identified local suppliers:
- Three regional NSW suppliers (exact names withheld in this draft — management to confirm names for publication)

Non-local suppliers:
- Metro Provisions Pty Ltd (interstate frozen goods) — 22% of March food spend. No public sustainability disclosures identified at time of analysis.

**Supplier code of conduct**
No supplier code of conduct was found in uploaded documents. This is a gap against both parent-brand ESG requirements and standard responsible procurement practice. A draft supplier code of conduct can be generated via Sustaina's Communications Studio.

**Note:** This section is based on March 2026 invoices only. A full-quarter analysis would require January and February invoices.`,
    citations: [
      { source_document: 'Headland_food_invoices_Mar.pdf', location: 'Supplier addresses and invoice totals, all pages' },
    ],
    data_gaps: [
      'January and February food supplier invoices not uploaded — local sourcing figure is March only.',
      'No supplier code of conduct uploaded.',
      'No linen, laundry, or cleaning supplier invoices provided.',
    ],
    status: 'partial',
  },
  {
    id: 'section-07',
    title: 'Waste and Food Practices',
    content: `**Data not provided for this section.**

No waste contractor reports, internal waste logs, or food waste records were uploaded for Q1 2026. This section cannot be populated without this data.

**What is needed to complete this section:**
- Waste contractor diversion report (general waste, recycling, organics volumes)
- Kitchen food waste log (daily or weekly, by category: produce, protein, dairy, prepared food)
- Bin weights or contractor tonnage statements

**Interim narrative (assumptions-based — management must verify before use):**
Without measured data, it is not possible to report waste figures. The property is assumed to separate general waste and recyclables based on local council requirements, but this has not been confirmed by documentation.

**Quick action:** Contact your waste contractor and request a Q1 diversion summary. This can typically be provided at no cost and will enable this section to be completed.`,
    citations: [],
    data_gaps: [
      'No waste contractor report uploaded.',
      'No food waste log uploaded.',
      'No waste diversion data available.',
    ],
    status: 'missing',
  },
  {
    id: 'section-08',
    title: 'Climate-Related Risks and Opportunities',
    content: `This section is aligned with the Australian Accounting Standards Board S2 (AASB S2) climate-related financial disclosures standard, which follows the TCFD framework structure.

**Physical risks**
Byron Bay and the Northern NSW coast face the following material physical climate risks relevant to this property:
- **Acute:** Increased frequency and severity of extreme weather events (storms, flooding), which may damage the property and disrupt operations.
- **Chronic:** Rising temperatures increasing cooling energy demand; sea-level rise and coastal erosion risk to the property's location.

**Transition risks**
- Tightening of energy efficiency regulations for commercial buildings (NABERS ratings may become mandatory for accommodation sector).
- Increasing cost of carbon-intensive energy if carbon pricing mechanisms intensify.
- Parent-brand ESG requirements may escalate, increasing reporting burden.

**Opportunities**
- Energy efficiency improvements offer direct cost savings (AUD $1,800–5,000/year estimated based on Q1 data).
- Credible sustainability positioning supports premium pricing and corporate travel bookings.
- Renewable energy transition may reduce energy cost exposure over a 5–10 year horizon.

**AASB S2 disclosure note:** This property is not currently subject to mandatory AASB S2 reporting as it falls below the large entity threshold. However, parent-brand cascade requirements and investor/lender scrutiny make voluntary alignment advisable. This draft is structured to enable efficient escalation to mandatory disclosure if thresholds are reached.`,
    citations: [
      { source_document: 'AASB S2 Climate-related Disclosures (2024)', location: 'Paragraphs 14–23: Physical and transition risk classification' },
    ],
    data_gaps: [
      'No formal climate risk assessment document uploaded.',
      'No insurance claim history or flood risk assessment provided.',
    ],
    status: 'partial',
  },
  {
    id: 'section-09',
    title: 'Actions and Targets',
    content: `**Current actions in progress (management-supplied)**
- Data not supplied. Management should list any current sustainability initiatives here.

**Recommended near-term actions (from Sustaina AI Audit — Q1 2026)**

| Action | Category | Priority | Est. Impact |
|---|---|---|---|
| Investigate February electricity spike | Energy | Immediate | AUD $1,800/qtr savings |
| Remove unsupported "most sustainable" claim from website | Communication | Immediate | Reduces ACCC greenwashing risk |
| Replace net-zero 2030 statement with evidence-based language | Communication | Immediate | Reduces regulatory risk |
| Switch to GreenPower electricity tariff | Energy | This quarter | Enables Scope 2 market-based accounting |
| Send sustainability questionnaire to Metro Provisions | Procurement | This quarter | Reduces supply chain ethics risk |
| Begin food waste log in kitchen | Waste | This quarter | Enables waste section in next report |
| Draft supplier code of conduct | Policy | This quarter | Required for parent-brand submission |

**Targets**
No formal sustainability targets have been set by the property. Setting a 12-month energy reduction target (suggested: 15% reduction in kWh/occupied room-night) is recommended as a first step.`,
    citations: [],
    data_gaps: ['No management-supplied current sustainability actions or formal targets provided.'],
    status: 'partial',
  },
  {
    id: 'section-10',
    title: 'Limitations and Data Gaps',
    content: `This report is a **draft for management review** prepared by Sustaina AI. It is not an assured report. The following limitations and data gaps apply.

**Data limitations**
- Waste data: No waste contractor reports or food waste logs were provided. The Waste and Food Practices section cannot be completed without this data.
- Full-quarter food invoices: Only March 2026 invoices were uploaded. Local sourcing figures are March-only and may not represent the full quarter.
- Linen, laundry, and cleaning suppliers: No invoices for these categories were uploaded. Supply chain coverage is incomplete.
- Occupancy data: Monthly occupancy figures were not provided. A Q1 average of 70% (equal to the annual average) has been applied to all intensity calculations.

**Estimation and assumption disclosure**
- Scope 2 electricity emissions are calculated using the NSW grid emissions factor from the Australian National Greenhouse Accounts Factors 2025 (0.552 kgCO₂e/kWh). This is a location-based factor. No market-based factor is available without a renewable energy certificate.
- Scope 1 gas emissions use the ANG Factors 2025 natural gas emission factor (0.0330 kgCO₂e/MJ).
- No Scope 3 calculation has been performed due to insufficient supplier data.

**Assurance**
This report has not been externally assured. Management should engage a qualified assurance provider before submitting this report externally (e.g., to parent-brand programs, investors, or regulators).

**Human review required**
All outputs from Sustaina are drafts for management review. No section of this report should be published or submitted without review and confirmation by an authorised representative of the property.`,
    citations: [
      { source_document: 'Australian National Greenhouse Accounts Factors 2025', location: 'Electricity and natural gas emissions factors' },
    ],
    data_gaps: [],
    status: 'complete',
  },
]

export const mockESGReport: ESGReportDraft = {
  id: 'report-001',
  hotel_id: 'mock-hotel-001',
  period: 'Q1 2026 (January–March)',
  framework: 'AASB S2 + GRI-aligned',
  sections: mockReportSections,
  report_readiness_score: 62,
  status: 'draft',
  generated_at: '2026-04-01T11:00:00Z',
}

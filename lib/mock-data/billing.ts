import type { CostAnalysisResult, MonthlyBill, SavingsRecommendation } from '@/types'

// Six months of billing data for The Headland Boutique Hotel (80 rooms)
// Q3–Q4 2025 (Jul–Dec) and Q1 2026 (Jan–Mar)
// Electricity rate: ~$0.34/kWh, Gas: ~$15/GJ, Water: ~$3.50/kL

export const mockMonthlyBills: MonthlyBill[] = [
  {
    month: 'Aug 2025',
    electricity_kwh: 51_200,
    electricity_cost: 17_408,
    gas_gj: 380,
    gas_cost: 5_700,
    water_kl: 880,
    water_cost: 3_080,
    occupancy_pct: 85,
    occupied_room_nights: 2_108,
  },
  {
    month: 'Sep 2025',
    electricity_kwh: 46_800,
    electricity_cost: 15_912,
    gas_gj: 360,
    gas_cost: 5_400,
    water_kl: 810,
    water_cost: 2_835,
    occupancy_pct: 78,
    occupied_room_nights: 1_872,
  },
  {
    month: 'Oct 2025',
    electricity_kwh: 43_500,
    electricity_cost: 14_790,
    gas_gj: 330,
    gas_cost: 4_950,
    water_kl: 760,
    water_cost: 2_660,
    occupancy_pct: 72,
    occupied_room_nights: 1_786,
  },
  {
    month: 'Nov 2025',
    electricity_kwh: 41_200,
    electricity_cost: 14_008,
    gas_gj: 310,
    gas_cost: 4_650,
    water_kl: 720,
    water_cost: 2_520,
    occupancy_pct: 68,
    occupied_room_nights: 1_632,
  },
  {
    month: 'Dec 2025',
    electricity_kwh: 47_600,
    electricity_cost: 16_184,
    gas_gj: 350,
    gas_cost: 5_250,
    water_kl: 850,
    water_cost: 2_975,
    occupancy_pct: 80,
    occupied_room_nights: 2_480,
  },
  {
    month: 'Jan 2026',
    electricity_kwh: 44_200,
    electricity_cost: 15_028,
    gas_gj: 390,
    gas_cost: 5_850,
    water_kl: 790,
    water_cost: 2_765,
    occupancy_pct: 70,
    occupied_room_nights: 2_170,
  },
  {
    month: 'Feb 2026',
    // Anomaly: 18% spike vs Jan/Mar despite similar occupancy
    electricity_kwh: 52_400,
    electricity_cost: 17_816,
    gas_gj: 400,
    gas_cost: 6_000,
    water_kl: 810,
    water_cost: 2_835,
    occupancy_pct: 68,
    occupied_room_nights: 1_904,
  },
  {
    month: 'Mar 2026',
    electricity_kwh: 45_400,
    electricity_cost: 15_436,
    gas_gj: 410,
    gas_cost: 6_150,
    water_kl: 800,
    water_cost: 2_800,
    occupancy_pct: 72,
    occupied_room_nights: 2_232,
  },
]

export const mockSavingsRecommendations: SavingsRecommendation[] = [
  {
    id: 'sav-001',
    category: 'Electricity',
    headline: 'Investigate February electricity spike — potential HVAC fault',
    finding:
      'February 2026 electricity consumption was 52,400 kWh — 18.5% higher than January (44,200 kWh) and 15.4% higher than March (45,400 kWh), despite February having the lowest occupancy of the three months (68%). On a cost-per-occupied-room-night basis, February cost $9.36/room-night versus a six-month average of $7.12. This suggests a fault or scheduling error rather than occupancy-driven demand.',
    potential_saving_aud_annual: 7_200,
    action:
      'Audit HVAC scheduling logs for February. Check whether a zone was left in occupied mode during low-occupancy periods. Install a basic energy sub-meter on the HVAC circuit to confirm. If a fault is confirmed, repairing it is estimated to save ~$600/month.',
    priority: 'Immediate',
    difficulty: 'Easy',
    confidence_level: 88,
  },
  {
    id: 'sav-002',
    category: 'Electricity',
    headline: 'Switch to off-peak hot water heating to reduce peak tariff exposure',
    finding:
      'Electricity costs average $0.34/kWh across all periods. If the property is on a flat-rate tariff, shifting hot water system operation to off-peak hours (typically 11pm–7am) can access rates of $0.14–0.18/kWh for that load. Hot water typically represents 20–25% of a hotel\'s electricity consumption.',
    potential_saving_aud_annual: 5_800,
    action:
      'Contact your electricity retailer and ask for a time-of-use tariff analysis. Install a timer on the hot water system to heat between 11pm and 6am. This is a low-cost change (timer installation ~$200–400) with a payback period under 1 month.',
    priority: 'This quarter',
    difficulty: 'Easy',
    confidence_level: 74,
  },
  {
    id: 'sav-003',
    category: 'Electricity',
    headline: 'LED lighting upgrade across common areas and guest rooms',
    finding:
      'Electricity intensity averages 21.8 kWh per occupied room-night over the six-month period. Industry benchmark for a boutique hotel with F&B is 18–22 kWh/room-night. Lighting accounts for approximately 25–30% of electricity use in hotels without a recent LED upgrade. An LED retrofit typically reduces lighting energy by 50–70%.',
    potential_saving_aud_annual: 4_200,
    action:
      'Conduct a lighting audit (many retailers offer this free). Replace remaining halogen and fluorescent fittings in corridors, restaurant, and conference areas first — these run longest. Estimated cost: AUD $3,000–6,000 for an 80-room property; payback typically 12–18 months.',
    priority: 'This quarter',
    difficulty: 'Medium',
    confidence_level: 70,
  },
  {
    id: 'sav-004',
    category: 'Water',
    headline: 'Water intensity consistently above benchmark — leaks or fixture inefficiency likely',
    finding:
      'Water consumption averages 0.39 kL per occupied room-night over the six months, with a peak of 0.48 kL/room-night in August 2025. The industry benchmark for a boutique hotel with a restaurant is 0.30–0.35 kL/room-night. At current water rates (~$3.50/kL), reducing intensity by 15% would save approximately 430 kL per quarter.',
    potential_saving_aud_annual: 6_000,
    action:
      'Conduct a water audit: check all irrigation systems for leaks, test toilet cisterns for silent leaks (dye test), and inspect kitchen dishwasher water consumption. Replace standard showerheads with 7.5 L/min WELS 3-star rated models (~$40 each). Check cooling tower blowdown frequency if applicable.',
    priority: 'This quarter',
    difficulty: 'Easy',
    confidence_level: 82,
  },
  {
    id: 'sav-005',
    category: 'Gas',
    headline: 'Gas cost rising in Q1 2026 despite stable occupancy — review kitchen equipment efficiency',
    finding:
      'Gas spend increased from $5,250/month in December 2025 to $6,150/month in March 2026 — a 17% increase over three months — while occupancy remained broadly stable (68–72%). This trend suggests either a tariff increase that has not been reviewed, or increasing consumption from ageing kitchen equipment or heating systems.',
    potential_saving_aud_annual: 4_500,
    action:
      'Request a gas tariff comparison from your retailer — commercial gas contracts can often be renegotiated. Have the kitchen range and oven serviced to check burner efficiency; a poorly calibrated burner can waste 15–20% of fuel. Check whether the pool heating system (if applicable) has been optimised for the cooler months.',
    priority: 'This quarter',
    difficulty: 'Medium',
    confidence_level: 72,
  },
  {
    id: 'sav-006',
    category: 'Supplier',
    headline: 'Interstate frozen-goods supplier adds freight cost — review local alternatives',
    finding:
      'Metro Provisions (interstate) accounts for approximately 22% of food spend. Freight costs embedded in interstate supplier pricing are typically 8–15% above equivalent local pricing for comparable products. Partial substitution with regional NSW suppliers (three of whom are already in use) could reduce this cost.',
    potential_saving_aud_annual: 11_400,
    action:
      'Review the top 5 product lines from Metro Provisions by spend. For each, identify whether a regional NSW supplier can match quality and price. Even substituting 40% of the Metro Provisions spend with local alternatives is estimated to save AUD $950/month at current food spend levels.',
    priority: 'This year',
    difficulty: 'Medium',
    confidence_level: 65,
  },
]

export const mockCostAnalysis: CostAnalysisResult = {
  hotel_id: 'mock-hotel-001',
  generated_at: '2026-04-01T10:00:00Z',
  months: mockMonthlyBills,
  recommendations: mockSavingsRecommendations,
  total_quarterly_spend:
    // Q1 2026 (Jan + Feb + Mar) total across all utilities
    (15_028 + 17_816 + 15_436) + // electricity
    (5_850 + 6_000 + 6_150) +    // gas
    (2_765 + 2_835 + 2_800),     // water  = 74,680
  total_potential_saving_annual:
    mockSavingsRecommendations.reduce((sum, r) => sum + r.potential_saving_aud_annual, 0),
}

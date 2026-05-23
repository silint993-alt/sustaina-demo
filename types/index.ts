// ─── Hotel ───────────────────────────────────────────────────────────────────

export interface Hotel {
  id: string
  user_id: string
  name: string
  location: string
  room_count: number
  occupancy_pct: number
  reporting_period: string
  parent_brand: string | null
  currency: string
  created_at: string
  updated_at: string
}

// ─── Documents ───────────────────────────────────────────────────────────────

export type DocumentType =
  | 'electricity_bill'
  | 'gas_bill'
  | 'water_bill'
  | 'supplier_invoice'
  | 'menu'
  | 'marketing_material'
  | 'staff_policy'
  | 'supplier_policy'
  | 'waste_report'
  | 'equipment_record'
  | 'other'

export type ExtractionStatus = 'pending' | 'processing' | 'complete' | 'error'
export type AnalysisStatus = 'pending' | 'processing' | 'complete' | 'error'

export interface HotelDocument {
  id: string
  hotel_id: string
  file_name: string
  file_url: string
  doc_type: DocumentType
  upload_date: string
  extraction_status: ExtractionStatus
  analysis_status: AnalysisStatus
}

// ─── Audit ────────────────────────────────────────────────────────────────────

export type RiskCategory =
  | 'Energy'
  | 'Water'
  | 'Procurement'
  | 'Ethics'
  | 'Communication'
  | 'Policy Gap'
  | 'Waste'
  | 'Food'

export type RiskLevel = 'Low' | 'Medium' | 'High'
export type Priority = 'Immediate' | 'This quarter' | 'This year'
export type FindingStatus = 'Unreviewed' | 'Acknowledged' | 'In Progress' | 'Dismissed'

export interface AuditFinding {
  id: string
  risk_category: RiskCategory
  headline: string
  evidence: string
  source_document: string
  risk_level: RiskLevel
  suggested_action: string
  estimated_impact: string
  priority: Priority
  confidence_level: number // 0–100
  status: FindingStatus
}

export interface AuditResult {
  id: string
  hotel_id: string
  run_date: string
  findings: AuditFinding[]
  esg_risk_score: number
  greenwashing_risk_score: number
}

// ─── ESG Report ───────────────────────────────────────────────────────────────

export type ReportSectionStatus = 'complete' | 'partial' | 'missing'

export interface Citation {
  source_document: string
  location: string // e.g. "Page 2, line 14" or "Q1 electricity bill"
}

export interface ReportSection {
  id: string
  title: string
  content: string
  citations: Citation[]
  data_gaps: string[]
  status: ReportSectionStatus
}

export type ReportStatus = 'draft' | 'reviewed' | 'exported'

export interface ESGReportDraft {
  id: string
  hotel_id: string
  period: string
  framework: string
  sections: ReportSection[]
  report_readiness_score: number
  status: ReportStatus
  generated_at: string
}

// ─── Communications ───────────────────────────────────────────────────────────

export type CommunicationType =
  | 'guest_message'
  | 'website_sustainability_page'
  | 'supplier_code_of_conduct'
  | 'staff_training'
  | 'social_media_post'
  | 'internal_policy'

export type GreenwashingVerdict = 'Pass' | 'Needs Revision' | 'Fail'

export interface GreenwashingFlag {
  category: string
  description: string
}

export interface GreenwashingAuditResult {
  unsupported_claims: string[]
  vague_language: string[]
  misleading_scope: string[]
  cherry_picking: string[]
  future_promises: string[]
  verdict: GreenwashingVerdict
}

export interface CommunicationOutput {
  id: string
  hotel_id: string
  output_type: CommunicationType
  brief: string
  draft: string
  greenwashing_audit: GreenwashingAuditResult
  revised_draft: string
  created_at: string
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardScores {
  esg_risk_score: number
  greenwashing_risk_score: number
  report_readiness_score: number
}

export interface PriorityAction {
  id: string
  description: string
  category: RiskCategory
  priority: Priority
  status: FindingStatus
  due_date?: string
  owner?: string
}

export interface ActivityItem {
  id: string
  type: 'upload' | 'audit' | 'report' | 'communication'
  description: string
  timestamp: string
}

export interface DocumentCount {
  doc_type: DocumentType
  count: number
  last_uploaded?: string
}

// ─── Cost & Savings Analysis ──────────────────────────────────────────────────

export interface MonthlyBill {
  month: string           // e.g. "Jan 2026"
  electricity_kwh: number
  electricity_cost: number
  gas_gj: number
  gas_cost: number
  water_kl: number
  water_cost: number
  occupancy_pct: number
  occupied_room_nights: number
}

export type SavingsCategory = 'Electricity' | 'Gas' | 'Water' | 'Supplier' | 'Operations'
export type SavingsDifficulty = 'Easy' | 'Medium' | 'Hard'

export interface SavingsRecommendation {
  id: string
  category: SavingsCategory
  headline: string
  finding: string
  potential_saving_aud_annual: number
  action: string
  priority: Priority
  difficulty: SavingsDifficulty
  confidence_level: number
}

export interface CostAnalysisResult {
  hotel_id: string
  generated_at: string
  months: MonthlyBill[]
  recommendations: SavingsRecommendation[]
  total_quarterly_spend: number
  total_potential_saving_annual: number
}

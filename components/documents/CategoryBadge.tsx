import { Badge } from '@/components/ui/Badge'
import type { DocumentType } from '@/types'

const docTypeConfig: Record<DocumentType, { label: string; variant: 'blue' | 'green' | 'orange' | 'purple' | 'yellow' | 'gray' | 'red' }> = {
  electricity_bill: { label: 'Electricity Bill', variant: 'blue' },
  gas_bill: { label: 'Gas Bill', variant: 'orange' },
  water_bill: { label: 'Water Bill', variant: 'blue' },
  supplier_invoice: { label: 'Supplier Invoice', variant: 'green' },
  menu: { label: 'Menu', variant: 'yellow' },
  marketing_material: { label: 'Marketing Material', variant: 'purple' },
  staff_policy: { label: 'Staff Policy', variant: 'gray' },
  supplier_policy: { label: 'Supplier Policy', variant: 'gray' },
  waste_report: { label: 'Waste Report', variant: 'green' },
  equipment_record: { label: 'Equipment Record', variant: 'gray' },
  other: { label: 'Other', variant: 'gray' },
}

export function CategoryBadge({ docType }: { docType: DocumentType }) {
  const config = docTypeConfig[docType]
  return <Badge variant={config.variant}>{config.label}</Badge>
}

export const docTypeLabels: Record<DocumentType, string> = Object.fromEntries(
  Object.entries(docTypeConfig).map(([key, val]) => [key, val.label])
) as Record<DocumentType, string>

export const docTypeOptions = Object.entries(docTypeConfig).map(([value, config]) => ({
  value: value as DocumentType,
  label: config.label,
}))

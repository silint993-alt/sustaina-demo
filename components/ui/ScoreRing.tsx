'use client'

import { cn } from '@/lib/utils'

interface ScoreRingProps {
  score: number // 0–100
  label: string
  description?: string
  size?: 'sm' | 'md' | 'lg'
  colorScheme?: 'risk' | 'readiness'
}

function getColor(score: number, scheme: 'risk' | 'readiness') {
  if (scheme === 'risk') {
    // Higher score = higher risk = worse (red)
    if (score >= 70) return { stroke: '#ef4444', text: 'text-red-600' }
    if (score >= 40) return { stroke: '#f59e0b', text: 'text-amber-600' }
    return { stroke: '#22c55e', text: 'text-green-600' }
  } else {
    // Higher score = more complete = better (green)
    if (score >= 70) return { stroke: '#22c55e', text: 'text-green-600' }
    if (score >= 40) return { stroke: '#f59e0b', text: 'text-amber-600' }
    return { stroke: '#ef4444', text: 'text-red-600' }
  }
}

const sizes = {
  sm: { r: 36, cx: 44, strokeW: 6, fontSize: 'text-lg', wh: 'w-22 h-22' },
  md: { r: 44, cx: 56, strokeW: 8, fontSize: 'text-2xl', wh: 'w-28 h-28' },
  lg: { r: 54, cx: 68, strokeW: 10, fontSize: 'text-3xl', wh: 'w-36 h-36' },
}

export function ScoreRing({
  score,
  label,
  description,
  size = 'md',
  colorScheme = 'readiness',
}: ScoreRingProps) {
  const { r, cx, strokeW } = sizes[size]
  const circumference = 2 * Math.PI * r
  const offset = circumference - (score / 100) * circumference
  const { stroke, text } = getColor(score, colorScheme)
  const dim = cx * 2

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} className="-rotate-90">
          <circle cx={cx} cy={cx} r={r} fill="none" stroke="#e5e7eb" strokeWidth={strokeW} />
          <circle
            cx={cx}
            cy={cx}
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeW}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn('font-bold', text, size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl')}>
            {score}
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5 max-w-[140px]">{description}</p>}
      </div>
    </div>
  )
}

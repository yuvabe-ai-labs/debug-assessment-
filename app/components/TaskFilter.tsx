'use client'
import { FilterPriority } from '@/types/task'

interface TaskFilterProps {
  activePriority: FilterPriority
  onFilterChange: (priority: FilterPriority) => void
}

const FILTERS: { value: FilterPriority; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

export function TaskFilter({ activePriority, onFilterChange }: TaskFilterProps) {
  return (
    <div className="flex gap-2">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            activePriority === value
              ? 'bg-blue-600 text-white'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

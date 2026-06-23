'use client'
import { Task } from '@/types/task'

interface TaskStatsProps {
  tasks: Task[]
}

export function TaskStats({ tasks }: TaskStatsProps) {
  // Bug 8: was useState — initialised once on mount, never updated when tasks changed; derive directly instead
  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800/60 rounded-lg text-sm border border-zinc-700/50">
      <span className="text-zinc-400">Completed</span>
      <span className="font-semibold text-white">{completedCount}</span>
      <span className="text-zinc-500">/ {tasks.length}</span>
    </div>
  )
}

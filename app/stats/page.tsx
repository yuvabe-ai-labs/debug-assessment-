import { initialTasks } from '@/data/initialTasks'
import { StatsPanel } from '@/app/components/StatsPanel'

export default function StatsPage() {
  return (
    <main className="max-w-2xl mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Task Analytics</h1>
        <p className="text-zinc-500 text-sm mt-0.5">Overview of your task statistics</p>
      </div>
      <StatsPanel tasks={initialTasks} />
    </main>
  )
}

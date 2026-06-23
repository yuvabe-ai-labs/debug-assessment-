'use client'
import { useState } from 'react'
import { Task, FilterPriority } from '@/types/task'
import { initialTasks } from '@/data/initialTasks'
import { TaskForm } from '@/app/components/TaskForm'
import { TaskList } from '@/app/components/TaskList'
import { TaskStats } from '@/app/components/TaskStats'
import { TaskFilter } from '@/app/components/TaskFilter'
import { Search } from 'lucide-react'
import Link from 'next/link'

// interface initialFormState FormState={

// }
export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activePriority, setActivePriority] = useState<FilterPriority>('all')
  const [searchText, setSearchText] = useState('')

  const handleAdd = (newTask: Task) => {
    tasks.push(newTask)
    //setTasks(newTask)   
    setTasks( [...tasks,newTask])
  }

  const handleToggle = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const handleEdit = (id: string, title: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)))
  }
  
  const handleClearAll = () => {
    //setTasks(initialFormState)
    // setTasks({
    //   id: "",
    //   title: '',
    //   completed: false,
    //   priority: '',
    //   createdAt: new Date(),
    //})
    
  }

  return (
    <main className="max-w-2xl mx-auto py-10 px-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">TaskFlow</h1>
          <p className="text-zinc-500 text-sm mt-0.5">Manage your tasks</p>
        </div>
        <div className="flex items-center gap-3">
          <TaskStats tasks={tasks} />
          <Link href="/stats" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
            View Stats →
          </Link>
        </div>
      </div>

      <TaskForm onAdd={handleAdd} />

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search tasks..."
            className="w-full pl-9 pr-3 py-2 bg-zinc-800 rounded-lg text-sm text-white placeholder:text-zinc-500 border border-zinc-700 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <button
          onClick={handleClearAll}
          className="text-sm text-red-400 hover:text-red-300 transition-colors shrink-0"
        >
          Clear All
        </button>
      </div>

      <TaskFilter activePriority={activePriority} onFilterChange={setActivePriority} />

      <TaskList
        tasks={tasks}
        activePriority={activePriority}
        searchText={searchText}
        onToggle={handleToggle}  // it was handle delete instead of handleToggle so noe its fixed
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </main>
  )
}

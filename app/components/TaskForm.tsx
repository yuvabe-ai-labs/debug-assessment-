'use client'
import { useState } from 'react'
import { Task, Priority } from '@/types/task'
import { Plus } from 'lucide-react'

interface TaskFormProps {
  onAdd: (task: Task) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [input, setInput] = useState("")
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: input.trim(),
      completed: false,
      priority,
      createdAt: new Date(),
    }

    onAdd(newTask)
    setInput("")   // setInput(input) retains the input so empty the input box after onAdd
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-3 py-2 bg-zinc-800 rounded-lg text-sm text-white placeholder:text-zinc-500 border border-zinc-700 focus:outline-none focus:border-blue-500 transition-colors"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="px-3 py-2 bg-zinc-800 rounded-lg text-sm text-white border border-zinc-700 focus:outline-none focus:border-blue-500 transition-colors"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button
        type="submit"
        //onClick ={()=>handleSubmit}   // the item was not getting added 
        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-4 h-4" />
        Add
      </button>
    </form>
  )
}

'use client'
import { useState } from 'react'
import { Task } from '@/types/task'
import { Trash2, Check, X } from 'lucide-react'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
}

const PRIORITY_STYLES = {
  high: 'bg-red-500/10 text-red-400 border-red-500/20',
  medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  low: 'bg-green-500/10 text-green-400 border-green-500/20',
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(task.id, editTitle.trim())
    } else {
      setEditTitle(task.title)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') { setEditTitle(task.title); setIsEditing(false) }
  }

  return (
    <li
      className="flex items-center gap-3 p-3 bg-zinc-900 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors group cursor-pointer"
      onClick={() => !isEditing && setIsEditing(true)}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        // Bug 5: click bubbled to <li> onClick, opening edit mode whenever checkbox was clicked
        onClick={(e) => e.stopPropagation()}
        className="w-4 h-4 accent-blue-500 shrink-0 cursor-pointer"
      />

      {isEditing ? (
        <>
          <input
            type="text"
            // Bug 9: was value={task.title} (read-only prop) — input was frozen; switched to local editTitle state
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-zinc-800 px-2 py-1 rounded text-sm text-white border border-zinc-600 focus:outline-none focus:border-blue-500"
            autoFocus
          />
          <button onClick={handleSave} className="text-green-400 hover:text-green-300">
            <Check className="w-4 h-4" />
          </button>
          <button onClick={() => { setEditTitle(task.title); setIsEditing(false) }} className="text-zinc-500 hover:text-zinc-300">
            <X className="w-4 h-4" />
          </button>
        </>
      ) : (
        <>
          <span
            className={`flex-1 text-sm select-none ${
              // Bug 7: was task.done (never set) — strikethrough never applied; fixed to task.completed
              task.completed ? 'line-through text-zinc-500' : 'text-white'
            }`}
          >
            {task.title}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
          <button
            onClick={() => onDelete(task.id)}
            className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </>
      )}
    </li>
  )
}

export interface Task {
  id: string
  title: string
  completed: boolean
  done?: boolean
  priority: 'high' | 'medium' | 'low'
  createdAt: Date
}

export type Priority = 'high' | 'medium' | 'low'
export type FilterPriority = 'all' | Priority

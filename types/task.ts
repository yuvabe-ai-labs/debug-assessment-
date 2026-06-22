export interface Task {
  id: string
  title: string
  completed: boolean
  done?: boolean        // decoy field — Bug 4 checks this instead of completed
  priority: 'high' | 'medium' | 'low'
  createdAt: Date
}

export type Priority = 'high' | 'medium' | 'low'
export type FilterPriority = 'all' | Priority

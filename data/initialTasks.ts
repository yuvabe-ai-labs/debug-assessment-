import { Task } from '@/types/task'

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Set up project structure',
    completed: true,
    priority: 'high',
    createdAt: new Date('2026-06-20'),
  },
  {
    id: '2',
    title: 'Review intern onboarding docs',
    completed: true,
    priority: 'medium',
    createdAt: new Date('2026-06-21'),
  },
  {
    id: '3',
    title: 'Fix the login page bug',
    completed: false,
    priority: 'high',
    createdAt: new Date('2026-06-22'),
  },
  {
    id: '4',
    title: 'Write unit tests for API',
    completed: false,
    priority: 'medium',
    createdAt: new Date('2026-06-22'),
  },
  {
    id: '5',
    title: 'Update README documentation',
    completed: false,
    priority: 'low',
    createdAt: new Date('2026-06-22'),
  },
  {
    id: '6',
    title: 'Code review PR #42',
    completed: false,
    priority: 'high',
    createdAt: new Date('2026-06-22'),
  },
]

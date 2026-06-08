export type Task = {
  id: string
  title: string
  description: string
  dueDate: string
  completed: boolean
  createdAt: string
}

export type TaskDraft = {
  title: string
  description: string
  dueDate: string
}

export type TaskUpdate = {
  title: string
  description: string
  dueDate: string
}

export type TaskFilter = 'all' | 'pending' | 'completed'

export type TaskStats = {
  total: number
  pending: number
  completed: number
  progress: number
}

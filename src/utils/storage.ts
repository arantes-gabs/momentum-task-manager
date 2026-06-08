import type { Task } from '../types/task'

const TASKS_STORAGE_KEY = 'momentum.tasks.v1'
const PROFILE_STORAGE_KEY = 'momentum.profile.name.v1'

type TaskCandidate = {
  id: unknown
  title: unknown
  description: unknown
  dueDate?: unknown
  completed: unknown
  createdAt: unknown
}

const hasTaskFields = (value: unknown): value is TaskCandidate => {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'title' in value &&
    'description' in value &&
    'completed' in value &&
    'createdAt' in value
  )
}

const isValidDateString = (value: string): boolean => {
  return Number.isNaN(Date.parse(value)) === false
}

const isValidDueDate = (value: unknown): value is string => {
  if (typeof value !== 'string') {
    return false
  }

  if (value.length === 0) {
    return true
  }

  return /^\d{4}-\d{2}-\d{2}$/.test(value)
}

const toTask = (value: unknown): Task | null => {
  if (!hasTaskFields(value)) {
    return null
  }

  const normalizedDueDate =
    typeof value.dueDate === 'string' ? value.dueDate : ''

  if (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    isValidDueDate(normalizedDueDate) &&
    typeof value.completed === 'boolean' &&
    typeof value.createdAt === 'string' &&
    isValidDateString(value.createdAt)
  ) {
    return {
      id: value.id,
      title: value.title,
      description: value.description,
      dueDate: normalizedDueDate,
      completed: value.completed,
      createdAt: value.createdAt,
    }
  }

  return null
}

const toTaskList = (value: unknown): Task[] | null => {
  if (!Array.isArray(value)) {
    return null
  }

  const tasks = value.map(toTask)

  if (tasks.some((task) => task === null)) {
    return null
  }

  return tasks.filter((task) => task !== null)
}

export const loadTasks = (): Task[] => {
  const storedTasks = window.localStorage.getItem(TASKS_STORAGE_KEY)

  if (storedTasks === null) {
    return []
  }

  try {
    const parsedTasks: unknown = JSON.parse(storedTasks)

    const tasks = toTaskList(parsedTasks)

    if (tasks !== null) {
      return tasks
    }

    return []
  } catch {
    return []
  }
}

export const saveTasks = (tasks: Task[]): void => {
  if (tasks.length === 0) {
    clearStoredTasks()
    return
  }

  window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
}

export const clearStoredTasks = (): void => {
  window.localStorage.removeItem(TASKS_STORAGE_KEY)
}

export const loadProfileName = (): string => {
  const storedName = window.localStorage.getItem(PROFILE_STORAGE_KEY)

  if (storedName === null) {
    return ''
  }

  return storedName.trim()
}

export const saveProfileName = (name: string): void => {
  window.localStorage.setItem(PROFILE_STORAGE_KEY, name.trim())
}

export const clearStoredProfile = (): void => {
  window.localStorage.removeItem(PROFILE_STORAGE_KEY)
}

export const clearMomentumData = (): void => {
  clearStoredTasks()
  clearStoredProfile()
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Task, TaskDraft, TaskStats, TaskUpdate } from '../types/task'
import { loadTasks, saveTasks } from '../utils/storage'

type UseTasksResult = {
  tasks: Task[]
  stats: TaskStats
  createTask: (draft: TaskDraft) => boolean
  toggleTask: (id: string) => void
  updateTask: (id: string, update: TaskUpdate) => boolean
  deleteTask: (id: string) => void
  clearTasks: () => void
}

const createTaskId = (): string => {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const createTask = (draft: TaskDraft): Task => {
  return {
    id: createTaskId(),
    title: draft.title.trim(),
    description: draft.description.trim(),
    dueDate: draft.dueDate,
    completed: false,
    createdAt: new Date().toISOString(),
  }
}

export const useTasks = (): UseTasksResult => {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const stats = useMemo<TaskStats>(() => {
    const total = tasks.length
    const completed = tasks.filter((task) => task.completed).length
    const pending = total - completed
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

    return {
      total,
      pending,
      completed,
      progress,
    }
  }, [tasks])

  const handleCreateTask = useCallback((draft: TaskDraft): boolean => {
    if (draft.title.trim().length === 0) {
      return false
    }

    setTasks((currentTasks) => [createTask(draft), ...currentTasks])
    return true
  }, [])

  const toggleTask = useCallback((id: string): void => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== id) {
          return task
        }

        return {
          ...task,
          completed: !task.completed,
        }
      }),
    )
  }, [])

  const updateTask = useCallback((id: string, update: TaskUpdate): boolean => {
    const title = update.title.trim()

    if (title.length === 0) {
      return false
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== id) {
          return task
        }

        return {
          ...task,
          title,
          description: update.description.trim(),
          dueDate: update.dueDate,
        }
      }),
    )

    return true
  }, [])

  const deleteTask = useCallback((id: string): void => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }, [])

  const clearTasks = useCallback((): void => {
    setTasks([])
  }, [])

  return {
    tasks,
    stats,
    createTask: handleCreateTask,
    toggleTask,
    updateTask,
    deleteTask,
    clearTasks,
  }
}

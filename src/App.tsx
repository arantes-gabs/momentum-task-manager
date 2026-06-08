import { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { AnimatedNumber } from './components/AnimatedNumber'
import { ProfileDialog } from './components/ProfileDialog'
import { TaskDashboard } from './components/TaskDashboard'
import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { useProfile } from './hooks/useProfile'
import { useTasks } from './hooks/useTasks'
import type { Task, TaskFilter } from './types/task'
import { clearMomentumData } from './utils/storage'

const filterTasks = (tasks: Task[], filter: TaskFilter): Task[] => {
  switch (filter) {
    case 'all':
      return tasks
    case 'pending':
      return tasks.filter((task) => !task.completed)
    case 'completed':
      return tasks.filter((task) => task.completed)
  }
}

function App() {
  const {
    tasks,
    stats,
    createTask,
    toggleTask,
    updateTask,
    deleteTask,
    clearTasks,
  } = useTasks()
  const { profileName, hasProfile, saveProfile, clearProfile } = useProfile()
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all')
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(!hasProfile)

  const filteredTasks = useMemo(
    () => filterTasks(tasks, activeFilter),
    [tasks, activeFilter],
  )

  const handleCloseProfileDialog = (): void => {
    if (hasProfile) {
      setIsProfileDialogOpen(false)
    }
  }

  const handleSaveProfile = (name: string): boolean => {
    const saved = saveProfile(name)

    if (saved) {
      setIsProfileDialogOpen(false)
    }

    return saved
  }

  const handleClearTasks = (): void => {
    if (window.confirm('Remover todas as tarefas?')) {
      clearTasks()
    }
  }

  const handleClearData = (): void => {
    if (window.confirm('Remover perfil e todas as tarefas?')) {
      clearMomentumData()
      clearTasks()
      clearProfile()
      setIsProfileDialogOpen(true)
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#08090a] px-3 py-3 text-zinc-100 sm:px-5 sm:py-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col rounded-none border-zinc-800/70 bg-[#0d0e10] px-4 py-5 shadow-2xl shadow-black/40 sm:rounded-2xl sm:border sm:px-8 sm:py-8 lg:px-10">
        <Header
          onEditName={() => setIsProfileDialogOpen(true)}
          onClearTasks={handleClearTasks}
          onClearData={handleClearData}
        />

        <div className="mt-8 flex flex-col gap-6">
          <TaskDashboard stats={stats} profileName={profileName} />

          <TaskForm onCreateTask={createTask} />

          <div className="flex flex-col gap-4">
            <TaskFilters
              activeFilter={activeFilter}
              stats={stats}
              onChangeFilter={setActiveFilter}
            />

            <div className="h-px bg-zinc-800/80" />

            <TaskList
              tasks={filteredTasks}
              filter={activeFilter}
              onToggleTask={toggleTask}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />

            <footer className="border-t border-zinc-800/80 pt-5 text-sm text-zinc-400 sm:flex sm:items-center sm:justify-between">
              <p>
                Você está construindo{' '}
                <span className="text-orange-500">momentum.</span>
              </p>
              <p className="mt-3 sm:mt-0">
                <AnimatedNumber value={stats.total} /> tarefas no total
              </p>
            </footer>
          </div>
        </div>
      </div>

      <ProfileDialog
        key={`${profileName}-${isProfileDialogOpen ? 'open' : 'closed'}`}
        isOpen={isProfileDialogOpen}
        initialName={profileName}
        onClose={handleCloseProfileDialog}
        onSave={handleSaveProfile}
      />
    </main>
  )
}

export default App

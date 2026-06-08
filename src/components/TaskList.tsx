import { AnimatePresence, motion } from 'framer-motion'
import { CalendarClock, CheckCircle2, Clock3, ListTodo } from 'lucide-react'
import type { Task, TaskFilter, TaskUpdate } from '../types/task'
import { formatDueSectionTitle, getDateDistanceInDays } from '../utils/date'
import { AnimatedNumber } from './AnimatedNumber'
import { EmptyState } from './EmptyState'
import { TaskItem } from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  filter: TaskFilter
  onToggleTask: (id: string) => void
  onUpdateTask: (id: string, update: TaskUpdate) => boolean
  onDeleteTask: (id: string) => void
}

type TaskSectionTone = 'orange' | 'green' | 'blue' | 'red' | 'neutral'

type TaskSection = {
  title: string
  tone: TaskSectionTone
  tasks: Task[]
  order: number
}

type TaskSectionHeaderProps = {
  section: TaskSection
}

const getTaskSections = (tasks: Task[], filter: TaskFilter): TaskSection[] => {
  if (filter === 'completed') {
    return [
      {
        title: 'Concluídas',
        tone: 'green',
        tasks,
        order: 10_000,
      },
    ]
  }

  const pendingTasks = tasks.filter((task) => !task.completed)
  const completedTasks = tasks.filter((task) => task.completed)
  const pendingSections = createPendingSections(pendingTasks)

  if (filter === 'pending') {
    return pendingSections
  }

  const sections = [...pendingSections]

  if (completedTasks.length > 0) {
    sections.push({
      title: 'Concluídas',
      tone: 'green',
      tasks: completedTasks,
      order: 10_000,
    })
  }

  return sections
}

const getSectionTone = (dateKey: string): TaskSectionTone => {
  if (dateKey.length === 0) {
    return 'neutral'
  }

  const distance = getDateDistanceInDays(dateKey)

  if (distance < 0) {
    return 'red'
  }

  if (distance === 0) {
    return 'orange'
  }

  return 'blue'
}

const getSectionOrder = (dateKey: string): number => {
  if (dateKey.length === 0) {
    return 9_000
  }

  const distance = getDateDistanceInDays(dateKey)

  if (distance < 0) {
    return -1_000 + distance
  }

  return distance
}

const createPendingSections = (tasks: Task[]): TaskSection[] => {
  const sections = new Map<string, TaskSection>()

  tasks.forEach((task) => {
    const dateKey = task.dueDate
    const sectionTitle =
      dateKey.length > 0 ? formatDueSectionTitle(dateKey) : 'Pendentes'
    const sectionKey = dateKey.length > 0 ? sectionTitle : 'Pendentes'
    const currentSection = sections.get(sectionKey)

    if (currentSection) {
      currentSection.tasks.push(task)
      return
    }

    sections.set(sectionKey, {
      title: sectionTitle,
      tone: getSectionTone(dateKey),
      tasks: [task],
      order: getSectionOrder(dateKey),
    })
  })

  return [...sections.values()].sort((firstSection, secondSection) => {
    return firstSection.order - secondSection.order
  })
}

function TaskSectionHeader({ section }: TaskSectionHeaderProps) {
  const isCompletedSection = section.tone === 'green'
  const isOverdueSection = section.tone === 'red'
  const isFutureSection = section.tone === 'blue'
  const isNeutralSection = section.tone === 'neutral'
  const iconClassName = isCompletedSection
    ? 'border-emerald-500/70 text-emerald-400'
    : isOverdueSection
      ? 'border-red-400/70 text-red-300'
      : isFutureSection
        ? 'border-sky-400/70 text-sky-300'
        : isNeutralSection
          ? 'border-orange-500/70 text-orange-500'
          : 'border-orange-500/70 text-orange-500'

  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span
          className={`grid size-8 place-items-center rounded-full border text-lg leading-none ${iconClassName}`}
          aria-hidden="true"
        >
          {isCompletedSection ? (
            <CheckCircle2 className="size-4" />
          ) : isOverdueSection ? (
            <Clock3 className="size-4" />
          ) : isFutureSection ? (
            <CalendarClock className="size-4" />
          ) : (
            <ListTodo className="size-4" />
          )}
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-zinc-50">
          {section.title}
        </h2>
      </div>

      <span className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-sm text-zinc-400">
        <AnimatedNumber value={section.tasks.length} />
      </span>
    </div>
  )
}

export function TaskList({
  tasks,
  filter,
  onToggleTask,
  onUpdateTask,
  onDeleteTask,
}: TaskListProps) {
  const sections = getTaskSections(tasks, filter)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={filter}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.22 }}
      >
        {sections.length > 0 ? (
          <div className="flex flex-col gap-8">
            {sections.map((section) => (
              <section key={section.title}>
                <TaskSectionHeader section={section} />
                <motion.ul className="grid gap-2" layout>
                  <AnimatePresence mode="popLayout">
                    {section.tasks.map((task) => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={onToggleTask}
                        onUpdate={onUpdateTask}
                        onDelete={onDeleteTask}
                      />
                    ))}
                  </AnimatePresence>
                </motion.ul>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState filter={filter} />
        )}
      </motion.div>
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import type { TaskFilter, TaskStats } from '../types/task'
import { AnimatedNumber } from './AnimatedNumber'

type TaskFiltersProps = {
  activeFilter: TaskFilter
  stats: TaskStats
  onChangeFilter: (filter: TaskFilter) => void
}

type FilterOption = {
  label: string
  value: TaskFilter
  count: number
}

export function TaskFilters({
  activeFilter,
  stats,
  onChangeFilter,
}: TaskFiltersProps) {
  const options: FilterOption[] = [
    {
      label: 'Todas',
      value: 'all',
      count: stats.total,
    },
    {
      label: 'Pendentes',
      value: 'pending',
      count: stats.pending,
    },
    {
      label: 'Concluídas',
      value: 'completed',
      count: stats.completed,
    },
  ]

  return (
    <nav className="flex gap-2 overflow-x-auto" aria-label="Filtros de tarefas">
      {options.map((option) => {
        const isActive = option.value === activeFilter

        return (
          <motion.button
            key={option.value}
            className={`min-h-9 shrink-0 rounded-full px-3 py-1.5 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-orange-300 ${
              isActive
                ? 'bg-orange-500 text-zinc-950'
                : 'border border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-950 hover:text-zinc-100'
            }`}
            type="button"
            onClick={() => onChangeFilter(option.value)}
            aria-pressed={isActive}
            whileHover={{ y: -0.5 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{option.label}</span>
            <span
              className={`ml-2 ${
                isActive ? 'text-zinc-700' : 'text-zinc-500'
              }`}
            >
              <AnimatedNumber value={option.count} />
            </span>
          </motion.button>
        )
      })}
    </nav>
  )
}

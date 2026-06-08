import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { TaskStats } from '../types/task'
import { AnimatedNumber } from './AnimatedNumber'

type TaskDashboardProps = {
  stats: TaskStats
  profileName: string
}

const getTimeBasedGreeting = (date: Date): string => {
  const hour = date.getHours()

  if (hour >= 5 && hour < 12) {
    return 'Bom dia'
  }

  if (hour >= 12 && hour < 18) {
    return 'Boa tarde'
  }

  return 'Boa noite'
}

export function TaskDashboard({ stats, profileName }: TaskDashboardProps) {
  const [greeting, setGreeting] = useState(() =>
    getTimeBasedGreeting(new Date()),
  )
  const progressLabel = `${stats.progress}% concluído hoje`
  const taskLabel =
    stats.total === 1 ? '1 tarefa' : `${stats.total} tarefas`
  const greetingText =
    profileName.trim().length > 0 ? `${greeting}, ${profileName}` : greeting

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setGreeting(getTimeBasedGreeting(new Date()))
    }, 60_000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <section className="flex flex-col gap-7">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          {greetingText}<span className="text-orange-500">.</span>
        </h1>
        <p className="mt-3 text-base leading-7 text-zinc-400 sm:text-lg">
          Pequenas ações, sem distrações.
        </p>
      </div>

      <div className="w-full">
        <div className="mb-3 flex items-end justify-between gap-4">
          <motion.p
            className="text-lg font-semibold text-zinc-50 sm:text-xl"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <AnimatedNumber
              value={stats.progress}
              suffix="%"
              className="text-2xl text-orange-500 sm:text-3xl"
            />{' '}
            concluído hoje
          </motion.p>
          <p className="text-sm text-zinc-500 sm:text-base">
            <AnimatedNumber value={stats.completed} /> de {taskLabel}
          </p>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-zinc-900"
          role="progressbar"
          aria-label={progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={stats.progress}
        >
          <motion.div
            className="h-full rounded-full bg-orange-500"
            initial={{ width: 0 }}
            animate={{ width: `${stats.progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </section>
  )
}

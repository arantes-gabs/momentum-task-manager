import { motion } from 'framer-motion'
import type { TaskFilter } from '../types/task'

type EmptyStateProps = {
  filter: TaskFilter
}

type EmptyStateCopy = {
  title: string
  description: string
}

const getEmptyStateCopy = (filter: TaskFilter): EmptyStateCopy => {
  switch (filter) {
    case 'all':
      return {
        title: 'Nenhuma tarefa por aqui',
        description: 'Adicione algo simples para começar.',
      }
    case 'pending':
      return {
        title: 'Sem tarefas pendentes',
        description: 'O filtro atual não tem nada aberto.',
      }
    case 'completed':
      return {
        title: 'Nenhuma tarefa concluída ainda',
        description: 'As tarefas finalizadas aparecem aqui.',
      }
  }
}

export function EmptyState({ filter }: EmptyStateProps) {
  const copy = getEmptyStateCopy(filter)

  return (
    <motion.div
      className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/35 px-6 py-10 text-center"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="mx-auto mb-4 size-8 rounded-full border border-zinc-700"
        aria-hidden="true"
      />
      <h3 className="text-base font-medium text-zinc-200">{copy.title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
        {copy.description}
      </p>
    </motion.div>
  )
}

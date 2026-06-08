import { motion } from 'framer-motion'
import { PlusCircle } from 'lucide-react'
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import type { TaskDraft } from '../types/task'

type TaskFormProps = {
  onCreateTask: (draft: TaskDraft) => boolean
}

const emptyDraft: TaskDraft = {
  title: '',
  description: '',
  dueDate: '',
}

export function TaskForm({ onCreateTask }: TaskFormProps) {
  const [draft, setDraft] = useState<TaskDraft>(emptyDraft)
  const [wasSubmitted, setWasSubmitted] = useState(false)
  const titleInputRef = useRef<HTMLInputElement>(null)

  const titleHasError = wasSubmitted && draft.title.trim().length === 0

  useEffect(() => {
    titleInputRef.current?.focus()
  }, [])

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft((currentDraft) => ({
      ...currentDraft,
      title: event.target.value,
    }))

    if (wasSubmitted) {
      setWasSubmitted(false)
    }
  }

  const handleDescriptionChange = (
    event: ChangeEvent<HTMLTextAreaElement>,
  ): void => {
    setDraft((currentDraft) => ({
      ...currentDraft,
      description: event.target.value,
    }))
  }

  const handleDueDateChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft((currentDraft) => ({
      ...currentDraft,
      dueDate: event.target.value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    setWasSubmitted(true)

    const created = onCreateTask(draft)

    if (created) {
      setDraft(emptyDraft)
      setWasSubmitted(false)
    }
  }

  return (
    <motion.form
      className="rounded-2xl border border-zinc-800 bg-zinc-950/55 p-3"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
        <div className="min-w-0">
          <label>
            <span className="sr-only">Título</span>
            <input
              ref={titleInputRef}
              className={`w-full rounded-xl border bg-zinc-900/40 px-4 py-3 text-base text-zinc-50 outline-none transition placeholder:text-zinc-500 focus:border-orange-500/70 ${
                titleHasError ? 'border-red-400/70' : 'border-zinc-800'
              }`}
              type="text"
              value={draft.title}
              onChange={handleTitleChange}
              placeholder="Adicionar uma nova tarefa..."
              aria-invalid={titleHasError}
              aria-describedby={titleHasError ? 'task-title-error' : undefined}
            />
          </label>

          <label>
            <span className="sr-only">Descrição opcional</span>
            <textarea
              className="mt-2 min-h-12 w-full resize-none rounded-xl border border-zinc-900 bg-transparent px-4 py-2 text-sm leading-6 text-zinc-300 outline-none transition placeholder:text-zinc-700 focus:border-orange-500/60"
              value={draft.description}
              onChange={handleDescriptionChange}
              placeholder="Detalhes opcionais"
            />
          </label>

          <label className="mt-2 flex flex-col gap-2 sm:max-w-56">
            <span className="text-xs font-medium text-zinc-500">
              Data opcional
            </span>
            <input
              className="min-h-10 rounded-xl border border-zinc-900 bg-transparent px-4 text-sm text-zinc-300 outline-none transition [color-scheme:dark] focus:border-orange-500/60"
              type="date"
              value={draft.dueDate}
              onChange={handleDueDateChange}
            />
          </label>

          {titleHasError ? (
            <motion.span
              id="task-title-error"
              className="mt-2 block px-1 text-sm text-red-300"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Informe um título para criar a tarefa.
            </motion.span>
          ) : null}
        </div>

        <div className="flex justify-end">
          <motion.button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-semibold text-zinc-950 outline-none transition focus-visible:ring-2 focus-visible:ring-orange-300"
            type="submit"
            aria-label="Adicionar tarefa"
            whileHover={{ y: -1, backgroundColor: '#fb923c' }}
            whileTap={{ scale: 0.98 }}
          >
            <PlusCircle className="size-4" />
            Adicionar
          </motion.button>
        </div>
      </div>
    </motion.form>
  )
}

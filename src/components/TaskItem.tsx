import {
  Check,
  Circle,
  CircleCheck,
  CalendarDays,
  MoreVertical,
  Pencil,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import type { Task, TaskUpdate } from '../types/task'
import { formatDueDateLabel, getDateDistanceInDays } from '../utils/date'
import { Modal } from './Modal'

type TaskItemProps = {
  task: Task
  onToggle: (id: string) => void
  onUpdate: (id: string, update: TaskUpdate) => boolean
  onDelete: (id: string) => void
}

export function TaskItem({
  task,
  onToggle,
  onUpdate,
  onDelete,
}: TaskItemProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [draft, setDraft] = useState<TaskUpdate>({
    title: task.title,
    description: task.description,
    dueDate: task.dueDate,
  })
  const [wasSubmitted, setWasSubmitted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)
  const titleHasError = wasSubmitted && draft.title.trim().length === 0
  const hasDescription = task.description.length > 0
  const hasDueDate = task.dueDate.length > 0
  const dateLabel = hasDueDate ? formatDueDateLabel(task.dueDate) : 'Sem data'
  const isOverdue = hasDueDate && getDateDistanceInDays(task.dueDate) < 0

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    const handleMouseDown = (event: MouseEvent): void => {
      if (!(event.target instanceof Node)) {
        return
      }

      if (!menuRef.current?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleMouseDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleMouseDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (isEditing) {
      window.setTimeout(() => titleInputRef.current?.focus(), 60)
    }
  }, [isEditing])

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

  const startEditing = (): void => {
    setDraft({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
    })
    setWasSubmitted(false)
    setIsMenuOpen(false)
    setIsEditing(true)
  }

  const cancelEditing = (): void => {
    setDraft({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
    })
    setWasSubmitted(false)
    setIsEditing(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    setWasSubmitted(true)

    if (onUpdate(task.id, draft)) {
      setWasSubmitted(false)
      setIsEditing(false)
    }
  }

  const handleToggleFromMenu = (): void => {
    onToggle(task.id)
    setIsMenuOpen(false)
  }

  const handleDelete = (): void => {
    onDelete(task.id)
    setIsConfirmingDelete(false)
  }

  return (
    <>
      <motion.li
        className={`group relative rounded-xl border p-4 transition ${
          isMenuOpen ? 'z-40' : 'z-0'
        } ${
          task.completed
            ? 'border-zinc-900 bg-zinc-950/35 opacity-80'
            : 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-700 hover:bg-zinc-950/95'
        }`}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: task.completed ? 0.8 : 1,
          y: 0,
          scale: task.completed ? 0.995 : 1,
        }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        whileHover={{ y: task.completed ? 0 : -1 }}
      >
        <div className={`flex gap-3 ${hasDescription ? '' : 'items-center'}`}>
          <div
            className={`flex w-10 shrink-0 justify-center ${
              hasDescription ? 'pt-1' : ''
            }`}
          >
            <motion.button
              className={`group/check relative grid size-8 place-items-center rounded-full outline-none transition focus-visible:ring-2 focus-visible:ring-orange-300 ${
                task.completed
                  ? 'text-emerald-400 hover:text-emerald-300'
                  : 'text-orange-500 hover:bg-orange-500/10'
              }`}
              type="button"
              onClick={() => onToggle(task.id)}
              aria-label={
                task.completed
                  ? `Marcar ${task.title} como pendente`
                  : `Concluir ${task.title}`
              }
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              {task.completed ? (
                <CircleCheck className="size-5" />
              ) : (
                <>
                  <motion.span
                    className="pointer-events-none absolute inset-1 rounded-full border border-orange-500/40"
                    style={{ transformOrigin: 'center' }}
                    animate={{ opacity: [0.65, 0, 0.65], scale: [1, 1.85, 1] }}
                    transition={{
                      duration: 1.8,
                      ease: 'easeInOut',
                      repeat: Infinity,
                    }}
                    aria-hidden="true"
                  />
                  <Circle className="size-5 transition group-hover/check:opacity-0" />
                  <Check className="absolute size-3 opacity-0 transition group-hover/check:opacity-100" />
                </>
              )}
            </motion.button>
          </div>

          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.form
                  key="editing"
                  className="flex flex-col gap-3"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  onSubmit={handleSubmit}
                >
                  <input
                    ref={titleInputRef}
                    className={`rounded-lg border bg-zinc-950/70 px-3 py-2 text-base font-medium text-zinc-50 outline-none transition focus:border-orange-500/70 ${
                      titleHasError ? 'border-red-400/70' : 'border-zinc-800'
                    }`}
                    value={draft.title}
                    onChange={handleTitleChange}
                    aria-invalid={titleHasError}
                  />
                  <textarea
                    className="min-h-16 resize-none rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-2 text-sm leading-6 text-zinc-300 outline-none transition focus:border-orange-500/70"
                    value={draft.description}
                    onChange={handleDescriptionChange}
                    placeholder="Descrição opcional"
                  />
                  <label className="flex max-w-56 flex-col gap-2">
                    <span className="text-xs font-medium text-zinc-500">
                      Data opcional
                    </span>
                    <input
                      className="min-h-10 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 text-sm text-zinc-300 outline-none transition [color-scheme:dark] focus:border-orange-500/70"
                      type="date"
                      value={draft.dueDate}
                      onChange={handleDueDateChange}
                    />
                  </label>
                  {titleHasError ? (
                    <p className="text-sm text-red-300">
                      O título não pode ficar vazio.
                    </p>
                  ) : null}
                  <div className="flex gap-2">
                    <button
                      className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-orange-500 px-3 text-sm font-semibold text-zinc-950 outline-none transition hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-orange-300"
                      type="submit"
                    >
                      <Save className="size-4" />
                      Salvar
                    </button>
                    <button
                      className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm text-zinc-300 outline-none transition hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-300"
                      type="button"
                      onClick={cancelEditing}
                    >
                      <X className="size-4" />
                      Cancelar
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="reading"
                  className={`flex justify-between gap-4 ${
                    hasDescription ? 'items-start' : 'items-center'
                  }`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="min-w-0">
                    <h3
                      className={`text-base font-medium leading-6 transition sm:text-lg ${
                        task.completed
                          ? 'text-zinc-500 line-through decoration-zinc-600'
                          : 'text-zinc-100'
                      }`}
                    >
                      {task.title}
                    </h3>
                    {hasDescription ? (
                      <p
                        className={`mt-1 break-words text-sm leading-6 ${
                          task.completed
                            ? 'text-zinc-600 line-through decoration-zinc-700'
                            : 'text-zinc-300'
                        }`}
                      >
                        {task.description}
                      </p>
                    ) : null}
                  </div>

                  <div
                    className={`flex shrink-0 items-center gap-2 ${
                      hasDescription ? 'pt-1' : ''
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        task.completed
                          ? 'bg-zinc-600'
                          : isOverdue
                            ? 'bg-red-400'
                            : hasDueDate
                              ? 'bg-sky-400'
                              : 'bg-orange-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`hidden items-center gap-1 text-sm sm:inline-flex ${
                        isOverdue && !task.completed
                          ? 'text-red-300'
                          : hasDueDate
                            ? 'text-sky-300'
                            : 'text-zinc-400'
                      }`}
                    >
                      <CalendarDays className="size-3.5" />
                      {dateLabel}
                    </span>

                    <div ref={menuRef} className="relative">
                      <motion.button
                        className="grid size-8 place-items-center rounded-full text-zinc-500 outline-none transition hover:bg-zinc-900 hover:text-zinc-100 focus-visible:ring-2 focus-visible:ring-orange-300"
                        type="button"
                        onClick={() =>
                          setIsMenuOpen((currentValue) => !currentValue)
                        }
                        aria-label={`Abrir ações de ${task.title}`}
                        aria-expanded={isMenuOpen}
                        whileHover={{ y: -0.5 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <MoreVertical className="size-4" />
                      </motion.button>

                      <AnimatePresence>
                        {isMenuOpen ? (
                          <motion.div
                            className="absolute right-0 top-9 z-50 w-56 rounded-xl border border-zinc-800 bg-[#111214] p-1.5 shadow-2xl shadow-black/50"
                            initial={{ opacity: 0, y: -4, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.98 }}
                            transition={{ duration: 0.14 }}
                          >
                            <button
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-zinc-200 outline-none transition hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-300"
                              type="button"
                              onClick={startEditing}
                            >
                              <Pencil className="size-4" />
                              Editar
                            </button>
                            <button
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-zinc-200 outline-none transition hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-300"
                              type="button"
                              onClick={handleToggleFromMenu}
                            >
                              {task.completed ? (
                                <RotateCcw className="size-4" />
                              ) : (
                                <Check className="size-4" />
                              )}
                              {task.completed
                                ? 'Marcar como pendente'
                                : 'Marcar como concluída'}
                            </button>
                            <button
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-300 outline-none transition hover:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-300"
                              type="button"
                              onClick={() => {
                                setIsMenuOpen(false)
                                setIsConfirmingDelete(true)
                              }}
                            >
                              <Trash2 className="size-4" />
                              Excluir
                            </button>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.li>

      <Modal
        title="Excluir tarefa?"
        description="Essa ação remove a tarefa da lista e atualiza o localStorage."
        isOpen={isConfirmingDelete}
        onClose={() => setIsConfirmingDelete(false)}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            className="min-h-10 rounded-xl border border-zinc-800 px-4 text-sm text-zinc-300 outline-none transition hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-300"
            type="button"
            onClick={() => setIsConfirmingDelete(false)}
          >
            Cancelar
          </button>
          <button
            className="min-h-10 rounded-xl bg-red-500 px-4 text-sm font-semibold text-zinc-950 outline-none transition hover:bg-red-400 focus-visible:ring-2 focus-visible:ring-red-300"
            type="button"
            onClick={handleDelete}
          >
            Excluir tarefa
          </button>
        </div>
      </Modal>
    </>
  )
}

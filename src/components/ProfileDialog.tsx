import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Modal } from './Modal'

type ProfileDialogProps = {
  isOpen: boolean
  initialName: string
  onClose: () => void
  onSave: (name: string) => boolean
}

export function ProfileDialog({
  isOpen,
  initialName,
  onClose,
  onSave,
}: ProfileDialogProps) {
  const [name, setName] = useState(initialName)
  const [wasSubmitted, setWasSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hasError = wasSubmitted && name.trim().length === 0

  useEffect(() => {
    if (!isOpen) {
      return
    }

    window.setTimeout(() => inputRef.current?.focus(), 80)
  }, [isOpen])

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    setWasSubmitted(true)

    if (onSave(name)) {
      onClose()
    }
  }

  return (
    <Modal
      title="Seu perfil"
      description="Use um nome curto para deixar o Momentum com cara de ferramenta sua."
      isOpen={isOpen}
      onClose={onClose}
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-300">Nome</span>
          <div
            className={`flex items-center gap-3 rounded-xl border bg-zinc-950/60 px-3 ${
              hasError ? 'border-red-400/70' : 'border-zinc-800'
            }`}
          >
            <User className="size-4 text-zinc-500" aria-hidden="true" />
            <input
              ref={inputRef}
              className="min-h-11 flex-1 bg-transparent text-zinc-50 outline-none placeholder:text-zinc-600"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex: Gabriel"
              aria-invalid={hasError}
            />
          </div>
          {hasError ? (
            <motion.span
              className="text-sm text-red-300"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Informe um nome para continuar.
            </motion.span>
          ) : null}
        </label>

        <button
          className="min-h-11 rounded-xl bg-orange-500 px-4 font-semibold text-zinc-950 outline-none transition hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-orange-300"
          type="submit"
        >
          Salvar nome
        </button>
      </form>
    </Modal>
  )
}

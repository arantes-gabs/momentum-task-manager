import {
  Eraser,
  Info,
  Pencil,
  Settings,
  Trash2,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Tooltip } from './Tooltip'

type PreferencesMenuProps = {
  onEditName: () => void
  onClearTasks: () => void
  onClearData: () => void
}

type PreferenceItem = {
  label: string
  description: string
  icon: LucideIcon
  action: () => void
  danger?: boolean
}

export function PreferencesMenu({
  onEditName,
  onClearTasks,
  onClearData,
}: PreferencesMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const items: PreferenceItem[] = [
    {
      label: 'Editar nome',
      description: 'Atualizar saudação',
      icon: Pencil,
      action: onEditName,
    },
    {
      label: 'Limpar tarefas',
      description: 'Remove só a lista',
      icon: Eraser,
      action: onClearTasks,
      danger: true,
    },
    {
      label: 'Limpar dados',
      description: 'Remove perfil e tarefas',
      icon: Trash2,
      action: onClearData,
      danger: true,
    },
    {
      label: 'Sobre',
      description: 'Ver conceito do app',
      icon: Info,
      action: () => setShowAbout(true),
    },
  ]

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    const handleMouseDown = (event: MouseEvent): void => {
      if (!(event.target instanceof Node)) {
        return
      }

      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleMouseDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleMouseDown)
    }
  }, [isOpen])

  useEffect(() => {
    if (!showAbout) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setShowAbout(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showAbout])

  const runAction = (action: () => void): void => {
    action()
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <Tooltip label="Preferências">
        <button
          className="grid size-10 place-items-center rounded-full border border-zinc-800 bg-zinc-950/70 text-zinc-400 outline-none transition hover:border-zinc-700 hover:text-zinc-100 focus-visible:ring-2 focus-visible:ring-orange-300"
          type="button"
          onClick={() => setIsOpen((currentValue) => !currentValue)}
          aria-expanded={isOpen}
          aria-label="Abrir preferências"
        >
          <Settings className="size-4" />
        </button>
      </Tooltip>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="absolute right-0 top-12 z-40 w-72 rounded-2xl border border-zinc-800 bg-[#111214] p-2 shadow-2xl shadow-black/50"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
          >
            {items.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-orange-300 ${
                    item.danger ? 'text-red-300' : 'text-zinc-200'
                  }`}
                  type="button"
                  onClick={() => runAction(item.action)}
                >
                  <Icon className="size-4 shrink-0" />
                  <span>
                    <span className="block text-sm font-medium">
                      {item.label}
                    </span>
                    <span className="block text-xs text-zinc-500">
                      {item.description}
                    </span>
                  </span>
                </button>
              )
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showAbout ? (
          <motion.div
            className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-zinc-800 bg-[#111214] p-4 text-sm leading-6 text-zinc-400 shadow-2xl shadow-black/50"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            <div className="mb-3 flex items-center gap-2 text-zinc-100">
              <Zap className="size-4 text-orange-500" />
              <p className="font-semibold">Momentum</p>
            </div>
            <p>
              Um task manager local para transformar pequenas ações em
              progresso visível.
            </p>
            <button
              className="mt-4 text-sm font-medium text-orange-400 outline-none hover:text-orange-300 focus-visible:ring-2 focus-visible:ring-orange-300"
              type="button"
              onClick={() => setShowAbout(false)}
            >
              Fechar
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

import { motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import { PreferencesMenu } from './PreferencesMenu'
import { Tooltip } from './Tooltip'

type HeaderProps = {
  onEditName: () => void
  onClearTasks: () => void
  onClearData: () => void
}

export function Header({
  onEditName,
  onClearTasks,
  onClearData,
}: HeaderProps) {
  return (
    <motion.header
      className="flex items-center justify-between gap-4"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-3">
        <div
          className="grid size-9 place-items-center rounded-lg border border-orange-500 bg-orange-500/10 text-sm font-bold text-orange-500"
          aria-hidden="true"
        >
          M
        </div>
        <p className="text-xl font-semibold tracking-tight text-zinc-50">
          Momentum
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Tooltip label="Editar perfil">
          <button
            className="grid size-10 place-items-center rounded-full border border-zinc-800 bg-zinc-950/70 text-zinc-400 outline-none transition hover:border-zinc-700 hover:text-zinc-100 focus-visible:ring-2 focus-visible:ring-orange-300"
            type="button"
            onClick={onEditName}
            aria-label="Editar perfil"
          >
            <UserRound className="size-4" />
          </button>
        </Tooltip>

        <PreferencesMenu
          onEditName={onEditName}
          onClearTasks={onClearTasks}
          onClearData={onClearData}
        />
      </div>
    </motion.header>
  )
}

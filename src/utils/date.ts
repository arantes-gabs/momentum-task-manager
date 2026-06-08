const DAY_IN_MS = 86_400_000

const dateLabelFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'short',
})

export const getTodayKey = (): string => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export const parseDateKey = (dateKey: string): Date => {
  const [year = '0', month = '1', day = '1'] = dateKey.split('-')

  return new Date(Number(year), Number(month) - 1, Number(day))
}

export const getDateDistanceInDays = (dateKey: string): number => {
  const today = parseDateKey(getTodayKey()).getTime()
  const targetDate = parseDateKey(dateKey).getTime()

  return Math.round((targetDate - today) / DAY_IN_MS)
}

export const formatDueDateLabel = (dateKey: string): string => {
  if (dateKey.length === 0) {
    return 'Sem data'
  }

  const distance = getDateDistanceInDays(dateKey)

  if (distance === 0) {
    return 'Hoje'
  }

  if (distance === 1) {
    return 'Amanhã'
  }

  if (distance === -1) {
    return 'Ontem'
  }

  return dateLabelFormatter.format(parseDateKey(dateKey))
}

export const formatDueSectionTitle = (dateKey: string): string => {
  const distance = getDateDistanceInDays(dateKey)

  if (distance === 0) {
    return 'Hoje'
  }

  if (distance === 1) {
    return 'Amanhã'
  }

  if (distance < 0) {
    return 'Atrasadas'
  }

  return `Para ${dateLabelFormatter.format(parseDateKey(dateKey))}`
}

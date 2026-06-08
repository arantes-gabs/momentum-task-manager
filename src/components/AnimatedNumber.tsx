import { useEffect, useRef, useState } from 'react'

type AnimatedNumberProps = {
  value: number
  suffix?: string
  className?: string
}

const easeOutCubic = (progress: number): number => {
  return 1 - Math.pow(1 - progress, 3)
}

const getAnimationDuration = (from: number, to: number): number => {
  const distance = Math.abs(to - from)

  return Math.min(900, Math.max(360, distance * 18))
}

export function AnimatedNumber({
  value,
  suffix = '',
  className,
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const displayValueRef = useRef(0)

  useEffect(() => {
    const startValue = displayValueRef.current
    const endValue = value

    if (startValue === endValue) {
      return
    }

    const duration = getAnimationDuration(startValue, endValue)
    const startTime = performance.now()
    let frameId = 0

    const updateValue = (currentTime: number): void => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutCubic(progress)
      const nextValue = Math.round(
        startValue + (endValue - startValue) * easedProgress,
      )

      if (nextValue !== displayValueRef.current) {
        displayValueRef.current = nextValue
        setDisplayValue(nextValue)
      }

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateValue)
        return
      }

      displayValueRef.current = endValue
      setDisplayValue(endValue)
    }

    frameId = window.requestAnimationFrame(updateValue)

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [value])

  return (
    <span className={className}>
      {displayValue}
      {suffix}
    </span>
  )
}

'use client'

import { useEffect, useState } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  finished: boolean
}

function calculateTimeLeft(startAt: string): TimeLeft {
  const distance = new Date(startAt).getTime() - Date.now()

  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, finished: true }
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    finished: false,
  }
}

export default function EventCountdown({ startAt }: { startAt: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeLeft(startAt))
    update()
    const timer = window.setInterval(update, 30_000)
    return () => window.clearInterval(timer)
  }, [startAt])

  if (timeLeft?.finished) {
    return (
      <div className="py-8 text-center md:py-12">
        <p className="text-4xl font-bold tracking-tight text-gray-800 md:text-5xl">
          本日開催！
        </p>
        <p className="mt-3 text-sm text-gray-500">
          申込ページで最新情報をご確認ください
        </p>
      </div>
    )
  }

  const values = [
    { label: '日', value: timeLeft?.days },
    { label: '時間', value: timeLeft?.hours },
    { label: '分', value: timeLeft?.minutes },
  ]

  return (
    <div className="mx-auto max-w-2xl">
      <div
        className="grid grid-cols-3 divide-x divide-gray-200"
        aria-live="polite"
      >
        {values.map((item) => (
          <div
            key={item.label}
            className="px-2 py-5 text-center sm:py-6 md:py-7"
          >
            <span className="block tabular-nums text-5xl font-bold leading-none tracking-tight text-gray-800 sm:text-6xl md:text-7xl">
              {item.value ?? '–'}
            </span>
            <span className="mt-3 block text-xs font-medium text-gray-500 sm:text-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

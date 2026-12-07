import { useEffect, useState } from 'react'
import type { Lang } from '../App'

const ID_KEY = 'sara3d_traveler_id'
const DAY_KEY = 'sara3d_traveler_day'

function getOrCreateTravelerId(): string {
  if (typeof localStorage === 'undefined') return ''
  let id = localStorage.getItem(ID_KEY)
  if (!id) {
    id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(ID_KEY, id)
  }
  return id
}

function formatLabel(count: number, lang: Lang): string {
  if (lang === 'en') {
    return count === 1 ? '1 traveler' : `${count} travelers`
  }
  return count === 1 ? '1 wędrowiec' : `${count} wędrowców`
}

export default function TravelersBadge({ lang }: { lang: Lang }) {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    const today = new Date().toISOString().slice(0, 10)
    const alreadyCountedToday =
      typeof localStorage !== 'undefined' && localStorage.getItem(DAY_KEY) === today
    const travelerId = getOrCreateTravelerId()

    const init: RequestInit = alreadyCountedToday
      ? { method: 'GET' }
      : {
          method: 'POST',
          headers: travelerId ? { 'X-Traveler-Id': travelerId } : undefined,
        }

    fetch('/api/visits', init)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: unknown } | null) => {
        if (!active || !data || typeof data.count !== 'number') return
        if (!alreadyCountedToday && typeof localStorage !== 'undefined') {
          localStorage.setItem(DAY_KEY, today)
        }
        setCount(data.count)
      })
      .catch(() => {
        // Silent fallback in local Vite dev where Cloudflare Pages Functions are not mounted.
      })

    return () => {
      active = false
    }
  }, [])

  if (count === null) return null

  return (
    <div
      className="travelers-badge"
      aria-label={lang === 'pl' ? 'Liczba wędrowców' : 'Number of travelers'}
    >
      <span className="travelers-star" aria-hidden="true">
        ✦
      </span>
      <span>{formatLabel(count, lang)}</span>
    </div>
  )
}

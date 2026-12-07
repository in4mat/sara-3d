import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'

// Fullscreen loading mask: tracks Three.js LoadingManager progress (useProgress),
// fades out and unmounts once models/textures reach 100% so the scene is ready on reveal.
// Pure graphic UI: progress ring with no text, using CSS transitions + setTimeout
// (reliable even in background tabs without depending on rAF).
export default function LoadingScreen() {
  const { progress } = useProgress()
  // One-way latch once 100% is reached, preventing jitter across batched asset loads
  const [reached, setReached] = useState(false)
  const [hiding, setHiding] = useState(false) // fade-out started
  const [removed, setRemoved] = useState(false) // unmounted
  // Track peak progress so the ring never shrinks when new assets register
  const peak = useRef(0)
  peak.current = Math.max(peak.current, Math.min(Math.max(progress, 0), 100))

  useEffect(() => {
    if (progress >= 100) setReached(true)
  }, [progress])

  // Once 100% is reached: brief hold -> fade out -> unmount (runs once)
  useEffect(() => {
    if (!reached) return
    const t1 = setTimeout(() => setHiding(true), 400)
    const t2 = setTimeout(() => setRemoved(true), 1100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reached])

  if (removed) return null

  const R = 34
  const C = 2 * Math.PI * R
  const offset = C * (1 - peak.current / 100)

  return (
    <div className={`loading-screen${hiding ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r={R} />
          <circle
            className="lr-arc"
            cx="40"
            cy="40"
            r={R}
            style={{ strokeDasharray: C, strokeDashoffset: offset }}
          />
        </svg>
      </div>
    </div>
  )
}

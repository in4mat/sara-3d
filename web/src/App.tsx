import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import TravelersBadge from './ui/TravelersBadge'
import MakerSeal from './ui/MakerSeal'
import { useStore } from './store'

function Backdrop() {
  // Click empty space to collapse active detail
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

export type Lang = 'en' | 'pl'

const COPY: Record<
  Lang,
  {
    title: string
    paragraphs: string[]
    scrollCue: string
    subtitle: string
    edition: string
    tagline: string
    sideNote: string
  }
> = {
  pl: {
    title: 'Sara',
    paragraphs: [
      'Witaj w swojej własnej krainie czarów, Księżniczko Ixo! Z okazji urodzin powstała ta magiczna scena 3D — przewijaj powoli w dół, odkryj ukryte rozdziały i niech ten rok będzie pełen blasku, mruczącego szczęścia i pięknych przygód.',
    ],
    scrollCue: 'PRZEWIŃ',
    subtitle: 'Księżniczka Ixa · 3D',
    edition: 'Edycja urodzinowa — 2026',
    tagline: 'Magia · Koty · Strategia',
    sideNote: 'Dla Sary · Księżniczka Ixa',
  },
  en: {
    title: 'Sara',
    paragraphs: [
      'Welcome to your very own wonderland, Princess Ixa! Crafted especially for your birthday — scroll gently down to uncover each chapter, and may this year sparkle with purring joy, clever victories, and enchanting adventures.',
    ],
    scrollCue: 'SCROLL',
    subtitle: 'Princess Ixa · 3D',
    edition: 'Birthday Edition — 2026',
    tagline: 'Magic · Cats · Strategy',
    sideNote: 'For Sara · Princess Ixa',
  },
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs, scrollCue } = COPY[lang]
  const { scrollY } = useScroll()
  // Always 100% crisp at scrollY = 0 regardless of viewport height or font size; smoothly blurs out on scroll
  const blur = useTransform(scrollY, [0, 260], ['blur(0px)', 'blur(14px)'])
  const opacity = useTransform(scrollY, [0, 260], [1, 0])
  // Parallax: title rises faster and widens letter-spacing; body rises slightly slower
  const titleY = useTransform(scrollY, [0, 320], [0, -72])
  const bodyY = useTransform(scrollY, [0, 320], [0, -38])
  const titleSpacing = useTransform(scrollY, [0, 320], ['0.02em', '0.36em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        style={{ filter: blur, opacity }}
      >
        {/* Keep entrance animation on inner wrapper so its fill does not override scroll opacity */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{scrollCue}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

function LangToggle({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <button
      className="lang-toggle"
      onClick={onToggle}
      aria-label="Przełącz język / Switch language"
    >
      {lang === 'en' ? 'PL' : 'EN'}
    </button>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('pl')
  const copy = COPY[lang]
  const { scrollY } = useScroll()
  // Works overlay: drives 3D darkening as the works section enters from bottom to mid viewport
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(15, 11, 24, 0)', 'rgba(15, 11, 24, 0.45)']
  )
  // Scroll darkening: dims 3D scene after leaving the hero so text stays legible
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // Hero scroll cue fades out on scroll
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // Frosted right rail fades in when entering the timeline section (clear on hero)
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // Hero decorative frame & corner metadata fade out on scroll
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      {/* Loading overlay: covers screen until 3D assets finish loading, then fades out */}
      <LoadingScreen />

      {/* Fixed 3D background */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: true, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#120d1d']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Scroll-darken scrim */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* Works-section fixed overlay (darkening only) */}
      <motion.div
        className="stage-fog"
        style={{ background: fogBg }}
        aria-hidden="true"
      />

      {/* Fixed frosted right rail (fades in for the highlights section) */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* Language toggle (PL / EN) */}
      <LangToggle lang={lang} onToggle={() => setLang((l) => (l === 'en' ? 'pl' : 'en'))} />

      {/* Subtle maker's signature stamp (bottom-left) */}
      <MakerSeal lang={lang} />

      {/* Subtle fairytale visit counter (Wędrowcy / Travelers, bottom-right) */}
      <TravelersBadge lang={lang} />

      {/* Hero decorative chrome: hairline frame, corner marks, metadata (fades on scroll) */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Sara</span>
          <span>{copy.subtitle}</span>
        </div>
        <div className="hero-meta hm-tr">{copy.edition}</div>
        <div className="hero-meta hm-bl">{copy.tagline}</div>
        <div className="hero-meta hm-right">{copy.sideNote}</div>
      </motion.div>

      {/* Fullscreen film-grain overlay (multiply blend) */}
      <NoiseOverlay />

      {/* Scrollable HTML content */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}

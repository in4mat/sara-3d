import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'
import type { Lang } from '../App'

// Bilingual showcase highlights (PL / EN).
// Keep `entries.length` equal to `FOCUS_POINTS.length` in `src/data/focusPoints.ts`.
interface HighlightEntry {
  period: string
  place: string
  role?: string
  points?: string[]
}

const HIGHLIGHTS: Record<Lang, { title: string; entries: HighlightEntry[] }> = {
  pl: {
    title: 'Z krainy czarów',
    entries: [
      {
        period: '01',
        place: 'Wszystkiego najlepszego, Sara',
        role: 'Księżniczka Ixa · Edycja urodzinowa',
        points: [
          'Niech każdy dzień nowego roku ma w sobie odrobinę magii — jak przejście przez fioletowe lustro-portal rodem z Equestria Girls: tyle ciepła, co mruczący kot na kolanach, i tyle satysfakcji, co perfekcyjnie rozwiązana zagadka.',
        ],
      },
      {
        period: '02',
        place: 'Umysł stratega i koci wdzięk',
        role: 'Łamigłówki · Gry logiczne · Koty',
        points: [
          'W świecie zagadek i gier logicznych czujesz się jak u siebie — dostrzegasz ukryte wzory tam, gdzie inni widzą labirynt, a towarzyszy temu prawdziwa słabość do kotów i ich niezależnej natury.',
        ],
      },
      {
        period: '03',
        place: 'Królowa Ostrzy i Gwiezdna Mapa',
        role: 'StarCraft & StarCraft II · Warframe',
        points: [
          'W StarCraft i StarCraft II rządzisz sektorem u boku legendarnej Królowej Ostrzy, a w Warframe przemierzasz planety i księżyce Układu Origin, misja po misji zapełniając każdy slot — bo prawdziwa księżniczka potrafi olśniewać w królewskim fiolecie i dowodzić całą galaktyką.',
        ],
      },
    ],
  },
  en: {
    title: 'From Wonderland',
    entries: [
      {
        period: '01',
        place: 'Happy Birthday, Sara',
        role: 'Princess Ixa · Birthday Edition',
        points: [
          'May every day ahead hold a touch of wonder — like stepping through a shimmering violet mirror portal straight out of Equestria Girls: as cozy as a purring cat curled up beside you and as bright as solving the trickiest riddle.',
        ],
      },
      {
        period: '02',
        place: 'Sharp Mind & Feline Grace',
        role: 'Puzzles · Logic Games · Cats',
        points: [
          'In the realm of puzzles and logic games you see hidden paths where others see a maze — paired with an unmistakable love for cats and their effortless charm.',
        ],
      },
      {
        period: '03',
        place: 'Queen of Blades & Star Chart',
        role: 'StarCraft & StarCraft II · Warframe',
        points: [
          'In StarCraft and StarCraft II you command the sector alongside the legendary Queen of Blades, while in Warframe you chart planets and moons across the Origin System, mission by mission filling every slot — proving a wonderland princess can shimmer in royal violet and rule an entire galaxy.',
        ],
      },
    ],
  },
}

// Each entry maps in order to a focus anchor in the glb (camera stop).
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Entry({ entry, index }: { entry: HighlightEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  const data = HIGHLIGHTS[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}

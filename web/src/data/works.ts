// Bilingual gallery & digital birthday card data (PL / EN).
// Pure data-driven: every item maps to a rich bilingual Markdown chapter in src/content/works/.

import type { Lang } from '../App'

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<Lang, WorksLang> = {
  pl: {
    title: 'Księga Księżniczki Ixy',
    closeLabel: 'Wróć',
    openLabel: 'Otwórz',
    hint: 'Przewijaj dalej',
    awardsLabel: 'Klejnoty harmonii',
    visitLabel: 'Odwiedź',
    detailPlaceholder: 'Tutaj możesz dopisać własny rozdział, zdjęcia lub wspomnienia.',
    phImageLabel: 'Miejsce na wspomnienie',
    phButtonLabel: 'Opcjonalny link',
    countLabel: (n) => `${n} rozdziałów`,
    sections: [
      {
        id: 'moments',
        no: '01',
        title: 'Ulubione światy',
        tagline: 'StarCraft & II · Warframe · Łamigłówki · Koty · Equestria Girls',
        items: [
          { name: 'StarCraft i StarCraft II — Królowa Ostrzy', meta: 'Sektor Koprulu', slug: 'starcraft-kerrigan' },
          { name: 'Warframe — Misje wśród Planet i Księżyców', meta: 'Układ Origin', slug: 'warframe-origin' },
          { name: 'Łamigłówki, Zagadki i Lustro Harmonii', meta: 'Strategia · Equestria Girls', slug: 'puzzles-logic' },
          { name: 'Kocie Towarzystwo i Mrucząca Magia', meta: 'Ulubione', slug: 'cats-vibe' },
        ],
        awards: ['Królowa Ostrzy', 'Mistrzyni Układu Origin', 'Czarodziejka Zagadek'],
        footer: 'Kliknij dowolny rozdział, żeby otworzyć poświęconą mu kartę z księgi',
      },
      {
        id: 'future',
        no: '02',
        title: 'Cyfrowa laurka i kulisy',
        tagline: 'Życzenia urodzinowe · Opowieść zza kulis',
        items: [
          { name: 'Cyfrowa Laurka dla Księżniczki Ixy', meta: 'Życzenia · 2026', slug: 'birthday-card-ixa' },
          { name: 'Wyprawa przez Krainę Zer i Jedynek', meta: 'Opowieść zza kulis · 2026', slug: 'making-of-sara-3d' },
          { name: 'Pieczęć Twórcy — „Tator” a.k.a. in4mat', meta: 'Wizytówka · 2026', slug: 'maker-stamp' },
        ],
        awards: ['Edycja Urodzinowa 2026', 'Kamień Milowy v8', '„Tator” a.k.a. in4mat'],
        footer: 'Idea, projekt, zmagania i wykonanie: „Tator” a.k.a. in4mat · dla Sary (Księżniczki Ixy)',
      },
    ],
  },
  en: {
    title: 'Princess Ixa’s Storybook',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Elements of Harmony',
    visitLabel: 'Visit',
    detailPlaceholder: 'You can add your own chapter, photos, or memories here anytime.',
    phImageLabel: 'Memory slot',
    phButtonLabel: 'Optional link',
    countLabel: (n) => `${n} chapters`,
    sections: [
      {
        id: 'moments',
        no: '01',
        title: 'Favorite Worlds',
        tagline: 'StarCraft & II · Warframe · Puzzles · Cats · Equestria Girls',
        items: [
          { name: 'StarCraft & StarCraft II — Queen of Blades', meta: 'Koprulu Sector', slug: 'starcraft-kerrigan-en' },
          { name: 'Warframe — Missions Across Planets & Moons', meta: 'Origin System', slug: 'warframe-origin-en' },
          { name: 'Puzzles, Logic Games & Mirror of Harmony', meta: 'Strategy · Equestria Girls', slug: 'puzzles-logic-en' },
          { name: 'Cozy Cat Energy & Purring Magic', meta: 'Favorites', slug: 'cats-vibe-en' },
        ],
        awards: ['Queen of Blades', 'Master of Origin System', 'Riddle Sorceress'],
        footer: 'Open any chapter to read its dedicated page from the storybook',
      },
      {
        id: 'future',
        no: '02',
        title: 'Digital Birthday Card & Making Of',
        tagline: 'Birthday Wishes · Behind the Scenes',
        items: [
          { name: 'Digital Birthday Card for Princess Ixa', meta: 'Wishes · 2026', slug: 'birthday-card-ixa-en' },
          { name: 'Quest through the Realm of Zeros and Ones', meta: 'Behind-the-Scenes Tale · 2026', slug: 'making-of-sara-3d-en' },
          { name: 'Maker’s Seal — “Tator” a.k.a. in4mat', meta: 'Colophon · 2026', slug: 'maker-stamp-en' },
        ],
        awards: ['Birthday Edition 2026', 'Milestone v8', '“Tator” a.k.a. in4mat'],
        footer: 'Idea, design, struggling & implementation: “Tator” a.k.a. in4mat · for Sara (Princess Ixa)',
      },
    ],
  },
}

// Bespoke fairytale SVG crest covers engineered with computed geometry.
export const SECTION_COVERS: Record<string, string> = {
  moments: '/works/cover-worlds.svg',
  future: '/works/cover-quest.svg',
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}

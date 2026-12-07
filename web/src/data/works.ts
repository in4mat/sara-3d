// Bilingual gallery / future projects data (PL / EN).
// Pure data-driven: Sara can add her own sections, works, and markdown details anytime.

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
    title: 'Twoja przestrzeń',
    closeLabel: 'Wróć',
    openLabel: 'Otwórz',
    hint: 'Przewijaj dalej',
    awardsLabel: 'Wyróżnienia',
    visitLabel: 'Odwiedź',
    detailPlaceholder: 'Tutaj możesz dodać własny opis, zdjęcia lub wideo — wystarczy plik Markdown w src/content/works/.',
    phImageLabel: 'Miejsce na zdjęcie / wideo',
    phButtonLabel: 'Opcjonalny link',
    countLabel: (n) => `${n} pozycji`,
    sections: [
      {
        id: 'moments',
        no: '01',
        title: 'Ulubione światy',
        tagline: 'StarCraft · Zagadki · Koty',
        items: [
          { name: 'StarCraft — Królowa Ostrzy', meta: 'Ulubiona gra', slug: 'starcraft-kerrigan' },
          { name: 'Łamigłówki i gry logiczne', meta: 'Strategia', slug: 'puzzles-logic' },
          { name: 'Kocie towarzystwo', meta: 'Ulubione', slug: 'cats-vibe' },
        ],
        footer: 'Dla Sary · Księżniczka Ixa — miejsce na Twoje ulubione kadry i notatki',
      },
      {
        id: 'future',
        no: '02',
        title: 'Projekty i kulisy',
        tagline: 'Jak to powstało · Plany',
        items: [
          { name: 'Wyprawa przez Krainę Zer i Jedynek', meta: 'Opowieść zza kulis · 2026', slug: 'making-of-sara-3d' },
          { name: 'Kolejne pomysły', meta: 'W planach', slug: 'project-2' },
        ],
        footer: 'Otwórz „Wyprawę przez Krainę Zer i Jedynek”, żeby przeczytać baśniową (i prawdziwą!) historię tej przygody',
      },
    ],
  },
  en: {
    title: 'Your Space',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Highlights',
    visitLabel: 'Visit',
    detailPlaceholder: 'Add your own story, photos, or videos here — just drop a Markdown file into src/content/works/.',
    phImageLabel: 'Photo / Video slot',
    phButtonLabel: 'Optional link',
    countLabel: (n) => `${n} items`,
    sections: [
      {
        id: 'moments',
        no: '01',
        title: 'Favorite Worlds',
        tagline: 'StarCraft · Puzzles · Cats',
        items: [
          { name: 'StarCraft — Queen of Blades', meta: 'All-time favorite', slug: 'starcraft-kerrigan' },
          { name: 'Puzzles & Logic Games', meta: 'Strategy', slug: 'puzzles-logic' },
          { name: 'Cozy Cat Energy', meta: 'Favorites', slug: 'cats-vibe' },
        ],
        footer: 'For Sara · Princess Ixa — space for your favorite snapshots and notes',
      },
      {
        id: 'future',
        no: '02',
        title: 'Projects & Making Of',
        tagline: 'Behind the Scenes · Next',
        items: [
          { name: 'Quest through the Realm of Zeros and Ones', meta: 'Behind-the-Scenes Tale · 2026', slug: 'making-of-sara-3d-en' },
          { name: 'Next ideas', meta: 'Upcoming', slug: 'project-2' },
        ],
        footer: 'Open “Quest through the Realm of Zeros and Ones” to read the fairytale (and true!) story of how it was forged',
      },
    ],
  },
}

// Optional section cover images (falls back to an elegant numbered gradient when absent).
export const SECTION_COVERS: Record<string, string> = {}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}

import { create } from 'zustand'

// Global interaction state: active expanded domain / hovered domain / entered flag
interface StoreState {
  active: string | null // currently expanded domain id (null = overview)
  hovered: string | null // hovered domain id
  entered: boolean // whether the user has passed the intro
  setActive: (id: string | null) => void
  setHovered: (id: string | null) => void
  enter: () => void
}

export const useStore = create<StoreState>((set) => ({
  active: null,
  hovered: null,
  entered: false,
  setActive: (id) => set({ active: id }),
  setHovered: (id) => set({ hovered: id }),
  enter: () => set({ entered: true }),
}))

// Dev debug hook: run __store.getState().setActive('ads') in console
declare global {
  interface Window {
    __store?: typeof useStore
  }
}
if (import.meta.env.DEV) window.__store = useStore

'use client'

import { useSyncExternalStore } from 'react'

const storageKey = 'medrix:motion'
const listeners = new Set<() => void>()
let system: MediaQueryList | undefined
let choice: string | null = null

function readChoice() {
  try { return window.localStorage.getItem(storageKey) } catch { return null }
}

export function motionIsReduced() {
  if (!system) {
    system = window.matchMedia('(prefers-reduced-motion: reduce)')
    choice = readChoice()
  }
  if (choice === 'on') return false
  if (choice === 'off') return true
  return system.matches
}

function notify() {
  listeners.forEach(listener => listener())
}

function syncStorage(event: StorageEvent) {
  if (event.key !== storageKey && event.key !== null) return
  choice = readChoice()
  notify()
}

export function subscribeMotion(listener: () => void) {
  motionIsReduced()
  if (!listeners.size) {
    system!.addEventListener('change', notify)
    window.addEventListener('storage', syncStorage)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      system!.removeEventListener('change', notify)
      window.removeEventListener('storage', syncStorage)
    }
  }
}

export function setMotionEnabled(enabled: boolean) {
  motionIsReduced()
  choice = enabled ? 'on' : 'off'
  try { window.localStorage.setItem(storageKey, choice) } catch { /* Keep the choice for this visit. */ }
  notify()
}

export function useSiteReducedMotion() {
  return useSyncExternalStore(subscribeMotion, motionIsReduced, () => true)
}

'use client'

import { useSyncExternalStore } from 'react'

let system: MediaQueryList | undefined

function systemPreference() {
  system ??= window.matchMedia('(prefers-reduced-motion: reduce)')
  return system
}

export function motionIsReduced() {
  return systemPreference().matches
}

export function subscribeMotion(listener: () => void) {
  const preference = systemPreference()
  preference.addEventListener('change', listener)
  return () => preference.removeEventListener('change', listener)
}

export function useSiteReducedMotion() {
  return useSyncExternalStore(subscribeMotion, motionIsReduced, () => true)
}

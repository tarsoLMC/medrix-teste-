'use client'

import { useLayoutEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { useSiteReducedMotion } from '@/lib/site-motion'

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduced = useSiteReducedMotion()
  useLayoutEffect(() => {
    document.documentElement.dataset.siteMotion = reduced ? 'off' : 'on'
  }, [reduced])
  return <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
}

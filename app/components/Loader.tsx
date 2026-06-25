'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[2000] grid place-items-center bg-obsidian"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, visibility: 'hidden' }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          aria-hidden
        >
          <motion.div
            className="absolute h-[42vmin] w-[42vmin] rounded-full bg-[radial-gradient(circle,rgba(241,221,174,.22),transparent_64%)] blur-xl"
            animate={{ scale: [1, 1.25, 1], opacity: [0.9, 0.5, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <motion.div
            className="translate-x-[.18em] font-serif text-[clamp(1.6rem,4vw,4rem)] uppercase tracking-[.38em] text-champagne"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Maison Aurum
          </motion.div>
          <div className="absolute bottom-[18%] h-px w-[min(340px,62vw)] overflow-hidden bg-white/15">
            <motion.span
              className="block h-full w-[45%] bg-gradient-to-r from-transparent via-champagne to-transparent"
              animate={{ x: ['-120%', '260%'] }}
              transition={{ duration: 1.35, repeat: Infinity, ease: [0.19, 1, 0.22, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

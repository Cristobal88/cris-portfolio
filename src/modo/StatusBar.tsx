import React from 'react'
import { motion } from 'framer-motion'

export function StatusBar({ onLight, transparent = false, background }: { onLight: boolean; transparent?: boolean; background?: string }) {
  return (
    <>
      {/* Solid background — occludes content scrolling under the status bar */}
      <div style={{
        position: 'absolute', inset: '0 0 auto',
        height: 62, zIndex: 199,
        background: transparent ? 'transparent' : (background ?? '#ffffff'),
        pointerEvents: 'none',
      }} />
      <div className="ios-island" style={{ zIndex: 201 }} />
      <motion.div
        animate={{ color: onLight ? '#000000' : '#ffffff' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: '0 0 auto',
          height: 62, zIndex: 200,
          display: 'flex', alignItems: 'center',
          padding: '14px 20px 0',
          pointerEvents: 'none', userSelect: 'none',
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.3px', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', lineHeight: 1, color: 'inherit' }}>9:41</span>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
            <rect x="0" y="8" width="3" height="4" rx="1"/>
            <rect x="5" y="5.5" width="3" height="6.5" rx="1"/>
            <rect x="10" y="3" width="3" height="9" rx="1"/>
            <rect x="15" y="0" width="3" height="12" rx="1"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
            <circle cx="8" cy="11" r="1.5"/>
            <path d="M4.6 7.9C5.7 6.7 6.8 6 8 6s2.3.7 3.4 1.9l1.2-1.2C11.1 5.1 9.6 4.3 8 4.3S4.9 5.1 3.4 6.7l1.2 1.2z"/>
            <path d="M1.5 4.8C3.2 3 5.5 1.9 8 1.9s4.8 1.1 6.5 2.9l1.2-1.2C13.7 1.6 11 .4 8 .4S2.3 1.6.3 3.6l1.2 1.2z"/>
          </svg>
          <div style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <div style={{ position: 'relative', width: 25, height: 12 }}>
              <div style={{ position: 'absolute', inset: 0, border: '1.5px solid currentColor', borderRadius: 3.5 }} />
              <div style={{ position: 'absolute', top: 2, left: 2, right: 2, bottom: 2, background: 'currentColor', borderRadius: 1.5 }} />
            </div>
            <div style={{ width: 1.5, height: 5, background: 'currentColor', opacity: 0.4, borderRadius: 1 }} />
          </div>
        </div>
      </motion.div>
    </>
  )
}

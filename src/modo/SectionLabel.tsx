import React from 'react'
import { FONT } from '../modo-ds'

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: 13, fontWeight: 500,
      color: '#717171',
      textTransform: 'uppercase',
      fontFamily: FONT.body,
    }}>
      {children}
    </span>
  )
}

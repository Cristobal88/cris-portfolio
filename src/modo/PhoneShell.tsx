import React from 'react'

export function PhoneShell({ children, background = '#ffffff' }: { children: React.ReactNode; background?: string }) {
  return (
    <div style={{
      width: 390, height: 844,
      borderRadius: 50, overflow: 'hidden',
      position: 'relative',
      transform: 'translateZ(0)',
      boxShadow: '0 48px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)',
      background,
      flexShrink: 0,
      display: 'flex', flexDirection: 'column',
    }}>
      {children}
    </div>
  )
}

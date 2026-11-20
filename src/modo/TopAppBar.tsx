import React from 'react'
import { COLOR, FONT } from '../modo-ds'
import { BellIcon } from './icons'

export function TopAppBar({ name = 'Cristobal', avatarSrc, onBell }: {
  name?: string
  avatarSrc?: string
  onBell?: () => void
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start',
      position: 'relative',
      padding: '8px 20px 12px',
      gap: 12,
    }}>
      {/* User avatar */}
      <div style={{
        width: 48, height: 48, borderRadius: 24,
        overflow: 'hidden', flexShrink: 0,
        background: '#c4d4de',
      }}>
        {avatarSrc && (
          <img
            src={avatarSrc}
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        )}
      </div>

      {/* Greeting — 22px Bold, two lines */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: COLOR.textDark, fontFamily: FONT.body, lineHeight: '28px' }}>
          Hola<br />{name}! 👋
        </div>
      </div>

      {/* Bell button — absolute at bottom-right per Figma layout */}
      <div
        onClick={onBell}
        style={{
          position: 'absolute',
          bottom: 12, right: 20,
          width: 48, height: 48,
          borderRadius: 18,
          background: '#f8f8f8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: COLOR.textDark,
          cursor: onBell ? 'pointer' : 'default',
        }}
      >
        <BellIcon />
      </div>
    </div>
  )
}

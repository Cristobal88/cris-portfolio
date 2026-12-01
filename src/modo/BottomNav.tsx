import React, { useState } from 'react'
import { FONT } from '../modo-ds'
import { HomeNavIcon, PromosNavIcon, WalletNavIcon, MenuNavIcon } from './icons'

const GREEN = '#008859'

const NAV_TABS = [
  { id: 'inicio',    label: 'Inicio',    Icon: HomeNavIcon,   badge: false },
  { id: 'promos',    label: 'Promos',    Icon: PromosNavIcon, badge: true  },
  { id: 'billetera', label: 'Billetera', Icon: WalletNavIcon, badge: false },
  { id: 'mas',       label: 'Más',       Icon: MenuNavIcon,   badge: false },
] as const

export function BottomNav({ activeTab = 0, onTabChange }: {
  activeTab?: number
  onTabChange?: (index: number) => void
}) {
  const [localActive, setLocalActive] = useState(activeTab)
  const active = onTabChange ? activeTab : localActive

  function handleTab(i: number) {
    setLocalActive(i)
    onTabChange?.(i)
  }

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 108, zIndex: 10, pointerEvents: 'none' }}>
      {/* Frosted glass pill */}
      <div style={{
        position: 'absolute',
        bottom: 30, left: 16, right: 16,
        borderRadius: 22,
        background: 'rgba(255,255,255,0.02)',
        backdropFilter: 'blur(7px)',
        WebkitBackdropFilter: 'blur(7px)',
        padding: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        pointerEvents: 'auto',
      }}>
        {NAV_TABS.map(({ id, label, Icon, badge }, i) => (
          <div
            key={id}
            onClick={() => handleTab(i)}
            style={{
              flexShrink: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 3,
              padding: 12,
              borderRadius: 20,
              background: active === i ? '#fff' : 'transparent',
              color: active === i ? GREEN : '#121212',
              boxShadow: active === i ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
              cursor: 'pointer',
            }}
          >
            <div style={{ position: 'relative' }}>
              <Icon selected={active === i} />
              {badge && (
                <div style={{
                  position: 'absolute', top: -2, right: -4,
                  width: 8, height: 8, borderRadius: 4,
                  background: '#E42C2C', border: '1.5px solid #f5f5f5',
                }} />
              )}
            </div>
            <span style={{ fontSize: 10, fontWeight: 500, fontFamily: FONT.body, color: 'inherit', lineHeight: '14px' }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Home indicator */}
      <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 134, height: 5, background: '#000', borderRadius: 100, opacity: 0.25 }} />
      </div>
    </div>
  )
}

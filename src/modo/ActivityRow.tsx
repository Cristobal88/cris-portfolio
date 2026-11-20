import React from 'react'
import { COLOR, FONT } from '../modo-ds'

export type ActivityRowProps = {
  variant: 'reintegro' | 'payment' | 'transfer'
  avatar: React.ReactNode
  name: string
  subject: string
  time: string
  amount: string       // include sign: '+$2.500' | '-$10.000'
  cashbackTag?: string // yellow bubble — payment variant only
}

export function ActivityRow({ variant, avatar, name, subject, time, amount, cashbackTag }: ActivityRowProps) {
  const sign   = amount[0] === '+' || amount[0] === '-' ? amount[0] : ''
  const digits = sign ? amount.slice(1) : amount

  // Sign color: green for reintegro (+), red for payment/transfer (-)
  const signColor = variant === 'reintegro' ? '#00471b' : '#e2034d'

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, paddingTop: 6, paddingBottom: 6 }}>
      {avatar}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: COLOR.textDark, fontFamily: FONT.body }}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
          <span style={{ fontSize: 14, color: '#717171', fontFamily: FONT.body }}>{subject}</span>
          <span style={{ fontSize: 14, color: '#717171' }}>·</span>
          <span style={{ fontSize: 14, color: '#717171', fontFamily: FONT.body }}>{time}</span>
        </div>
      </div>
      {/* Right column: amount + optional cashback bubble */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
        <div style={{ fontSize: 20, fontWeight: 400, fontFamily: FONT.body }}>
          <span style={{ color: signColor }}>{sign}</span>
          <span style={{ color: COLOR.textDark }}>{digits}</span>
        </div>
        {cashbackTag && (
          <div style={{ display: 'inline-flex', alignItems: 'center', background: '#FFC738', borderRadius: '15px 0px 15px 15px', padding: '4px 10px' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#121212', fontFamily: "'Quicksand', sans-serif", whiteSpace: 'nowrap', lineHeight: '14px' }}>{cashbackTag}</span>
          </div>
        )}
      </div>
    </div>
  )
}

import React from 'react'
import { COLOR, FONT } from '../modo-ds'
import { StarIcon } from './icons'

export function AccountCard({ logo, bankName, amount, accountType, last4, starred }: {
  logo: React.ReactNode; bankName: string; amount: string
  accountType: string; last4: string; starred?: boolean
}) {
  return (
    <div style={{
      width: 250, minWidth: 250, height: 124, flexShrink: 0,
      background: '#f8f8f8',
      border: '1px solid rgba(18,18,18,0.05)',
      borderRadius: 18,
      padding: '14px 16px 16px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {logo}
        <span style={{ fontSize: 15, fontWeight: 500, color: COLOR.textDark, fontFamily: FONT.body, marginLeft: 10, flex: 1 }}>
          {bankName}
        </span>
        {starred && <StarIcon />}
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, color: COLOR.textDark, fontFamily: FONT.body, letterSpacing: '-0.5px' }}>
        ${amount}
      </div>
      <div style={{ fontSize: 13, color: COLOR.placeholder, fontFamily: FONT.body }}>
        {accountType} · {last4}
      </div>
    </div>
  )
}

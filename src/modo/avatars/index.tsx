import React from 'react'
import { FONT } from '../../modo-ds'

export function LevisAvatar({ size = 48 }: { size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: '#C51230', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      <img
        src="/loyalty-nav/levis-logo.png"
        alt="Levi's"
        style={{ width: '80%', height: 'auto', display: 'block' }}
      />
    </div>
  )
}

export function McDonaldsAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="24" cy="24" r="24" fill="#D52B1E"/>
      <g clipPath="url(#mcdonalds-clip)">
        <path d="M29.6003 14.4013C31.809 14.4013 33.5998 23.7132 33.5998 35.2H36.8001C36.8001 22.8293 33.5763 12.8012 29.6004 12.8012C27.3383 12.8012 25.32 15.815 24.0003 20.5278C22.6809 15.815 20.662 12.8012 18.4 12.8012C14.4242 12.8012 11.1999 22.8293 11.1999 35.2H14.4006C14.4006 23.7132 16.1916 14.4013 18.4 14.4013C20.6091 14.4013 22.4005 22.9969 22.4005 33.6007H25.6001C25.6002 22.9969 27.3911 14.4013 29.6003 14.4013V14.4013ZM38.402 33.6007C38.8361 33.6007 39.1999 33.9444 39.1999 34.3966C39.1999 34.856 38.8361 35.1999 38.402 35.1999C37.9664 35.1999 37.5995 34.8558 37.5995 34.3966C37.5995 33.9444 37.9664 33.6007 38.402 33.6007ZM38.402 35.0831C38.7696 35.0831 39.0551 34.7877 39.0551 34.3969C39.0551 34.0129 38.7694 33.7178 38.402 33.7178C38.0298 33.7178 37.7446 34.0129 37.7446 34.3969C37.7445 34.7876 38.0298 35.0831 38.402 35.0831ZM38.0909 33.9322H38.4514C38.672 33.9322 38.7761 34.0201 38.7761 34.1992C38.7761 34.3681 38.6706 34.4387 38.5324 34.4534L38.7978 34.8668H38.642L38.3891 34.4647H38.2362V34.8668H38.091L38.0909 33.9322V33.9322ZM38.2361 34.3474H38.3872C38.5145 34.3474 38.6318 34.341 38.6318 34.1929C38.6318 34.0686 38.5254 34.0491 38.4276 34.0491H38.2362L38.2361 34.3474Z" fill="#FFC300"/>
      </g>
      <defs>
        <clipPath id="mcdonalds-clip">
          <rect width="28" height="22.4" fill="white" transform="translate(11.2 12.8)"/>
        </clipPath>
      </defs>
    </svg>
  )
}

export function UserCircleAvatar({ size = 48, initials = 'SD', src }: { size?: number; initials?: string; src?: string }) {
  if (src) {
    return (
      <div style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', flexShrink: 0 }}>
        <img src={src} alt={initials} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    )
  }
  return (
    <div style={{ width: size, height: size, borderRadius: size / 2, background: '#c4d4de', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontSize: size * 0.3, fontWeight: 700, color: '#5a7a8f', fontFamily: FONT.body }}>{initials}</span>
    </div>
  )
}

export function BnaBankCircle({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12.0334 5.02245C12.0101 5.00838 11.9775 4.99431 11.9682 4.98962C11.9542 4.98493 11.9262 4.98962 11.903 4.999L8.51751 6.66403C8.49423 6.67341 8.49423 6.68748 8.51751 6.68748H15.3676C15.3955 6.68748 15.3955 6.6781 15.3722 6.66403L12.0334 5.02245Z" fill="#007894"/>
      <path d="M12.0023 0C5.38441 0 0 5.38441 0 12.0023C0 18.6203 5.38441 24 12.0023 24C18.6203 24 24 18.6156 24 12.0023C24 5.3891 18.6156 0 12.0023 0ZM18.761 18.9721C18.761 18.9721 18.7469 19.0096 18.7235 19.0096H5.27653C5.27653 19.0096 5.23901 18.9955 5.23901 18.9721V17.6213C5.23901 17.6213 5.25308 17.5837 5.27653 17.5837H18.7282C18.7282 17.5837 18.7657 17.5978 18.7657 17.6213V18.9721H18.761ZM9.70412 15.4309V8.61599H11.2472V15.4356H12.7528V8.61599H14.2959V15.4356H15.839V8.61599H17.3774V15.4356H18.0621V16.8239C18.0621 16.8239 18.0481 16.8614 18.0246 16.8614H5.97538C5.97538 16.8614 5.93785 16.8474 5.93785 16.8239V15.4356H6.61794V8.61599H8.15634V15.4309H9.69943H9.70412ZM19.2113 7.17608L18.7844 7.92183C18.7704 7.94528 18.7375 7.96404 18.7094 7.96404H5.29998C5.27184 7.96404 5.23901 7.94528 5.22494 7.92183L4.79812 7.17608C4.78405 7.15263 4.79812 7.1198 4.81689 7.11042L11.9648 3.31132C11.9648 3.31132 12.0258 3.29724 12.0492 3.31132L19.1925 7.11042C19.2159 7.12449 19.2253 7.15263 19.2113 7.17608Z" fill="#007894"/>
    </svg>
  )
}

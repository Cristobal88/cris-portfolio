import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ModoButton,
  BankLogo,
  RewardsGemIcon,
  BackArrowIcon,
  ComprobanteIcon,
  ReceiptIcon,
  DiamondTrio,
  SuccessCheckmark,
  ConfirmSlider,
  COLOR,
  RADIUS,
  FONT,
} from '../modo-ds'
import {
  PhoneShell, StatusBar,
  BellIcon, ArrowUpIcon, QRIcon, StarIcon, LinkIcon, RechargeIcon, InviteIcon,
  HomeNavIcon, PromosNavIcon, WalletNavIcon, MenuNavIcon,
  LevisAvatar, McDonaldsAvatar, UserCircleAvatar, BnaBankCircle,
  SectionLabel, ActivityRow, AccountCard, TopAppBar, BottomNav,
} from '../modo'

const OVERLAY = COLOR.overlay  // rgba(255,255,255,0.15)

const GREEN = COLOR.green
const BLUE  = '#0049C4'

// ── Horizontal scroll helper — redirects vertical wheel to horizontal ─────────
function onWheelX(e: React.WheelEvent<HTMLDivElement>) {
  if (e.deltaY === 0) return
  e.currentTarget.scrollLeft += e.deltaY
  e.stopPropagation()
}

// ── Cuentas section ───────────────────────────────────────────────────────────
function CuentasSection() {
  return (
    <div style={{ marginTop: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 20px', marginBottom: 14 }}>
        <SectionLabel>Tus Cuentas</SectionLabel>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          {/* Money/transfer icon — Figma: Trazado_1631 + Trazado_1632 */}
          <div style={{ width: 48, height: 48, borderRadius: 24, background: COLOR.bgLight, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="23" height="23" viewBox="0 0 23 22.9963" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M0 11.4981C0 5.14789 5.14873 0 11.5 0C14.55 0 17.4751 1.21141 19.6317 3.36772C21.7884 5.52404 23 8.44863 23 11.4981C23 17.8484 17.8513 22.9963 11.5 22.9963C5.14873 22.9963 0 17.8484 0 11.4981ZM1.72515 11.4985C1.72515 16.8962 6.10157 21.2719 11.5002 21.2719C14.0926 21.2719 16.579 20.2422 18.4121 18.4094C20.2453 16.5765 21.2752 14.0906 21.2752 11.4985C21.2752 6.10083 16.8987 1.72513 11.5002 1.72513C6.10157 1.72513 1.72515 6.10083 1.72515 11.4985Z" fill="#121212"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M15.2373 10.6358H12.3623V8.52816H14.9498V6.80344H12.3623V5.74906H10.6373V6.80344H7.76235C7.286 6.80344 6.89985 7.18953 6.89985 7.6658V11.4981C6.89985 11.9744 7.286 12.3605 7.76235 12.3605H10.6373V14.4681H8.04985V16.1928H10.6373V17.2472H12.3623V16.1928H15.2373C15.7137 16.1928 16.0998 15.8067 16.0998 15.3305V11.4981C16.0998 11.0219 15.7137 10.6358 15.2373 10.6358ZM10.6374 10.6361H8.62494V8.52815H10.6374V10.6361ZM12.3624 14.4686H14.3749V12.3607H12.3624V14.4686Z" fill="#121212"/>
            </svg>
          </div>
          {/* Eye icon — Figma: Icon/eye-open */}
          <div style={{ width: 48, height: 48, borderRadius: 24, background: COLOR.bgLight, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="14" viewBox="0 0 20 13.682" fill="none">
              <path d="M10 1.82391C11.6735 1.8197 13.3141 2.28844 14.7327 3.17611C16.1514 4.06378 17.2902 5.33423 18.0179 6.84099C17.2866 8.34503 16.1468 9.61306 14.7289 10.5002C13.311 11.3873 11.6721 11.8577 9.99947 11.8577C8.32684 11.8577 6.68793 11.3873 5.27002 10.5002C3.85211 9.61306 2.71238 8.34503 1.98105 6.84099C2.70886 5.33407 3.84784 4.06351 5.26665 3.17583C6.68546 2.28815 8.32631 1.8195 10 1.82391ZM10 0C7.83859 0.00328301 5.72833 0.65777 3.9445 1.87809C2.16066 3.09841 0.786063 4.82791 0 6.84099C0.783149 8.8561 2.15702 10.5876 3.94149 11.8084C5.72596 13.0293 7.83775 13.6826 10 13.6826C12.1622 13.6826 14.274 13.0293 16.0585 11.8084C17.843 10.5876 19.2169 8.8561 20 6.84099C19.2139 4.82791 17.8393 3.09841 16.0555 1.87809C14.2717 0.65777 12.1614 0.00328301 10 0ZM10 4.56031C10.4515 4.55864 10.8933 4.69099 11.2696 4.94057C11.6458 5.19016 11.9395 5.54577 12.1134 5.96236C12.2874 6.37895 12.3337 6.83778 12.2467 7.28075C12.1596 7.72371 11.943 8.13087 11.6243 8.45068C11.3057 8.77048 10.8992 8.98853 10.4565 9.07721C10.0138 9.1659 9.55476 9.12123 9.13746 8.94886C8.72016 8.77649 8.36341 8.48418 8.11239 8.10894C7.86137 7.7337 7.72737 7.29243 7.72737 6.84099C7.72681 6.54204 7.78516 6.24591 7.89907 5.9695C8.01298 5.6931 8.18023 5.44183 8.39126 5.23005C8.6023 5.01827 8.85298 4.85012 9.12901 4.73521C9.40504 4.62029 9.701 4.56086 10 4.56031ZM10 2.7364C9.18744 2.73348 8.39228 2.97173 7.71524 3.42097C7.03819 3.87021 6.50972 4.51024 6.19674 5.25999C5.88376 6.00975 5.80036 6.83551 5.95709 7.63269C6.11383 8.42987 6.50365 9.16261 7.07719 9.73813C7.65073 10.3136 8.38219 10.706 9.17893 10.8656C9.97567 11.0252 10.8019 10.9448 11.5529 10.6345C12.3039 10.3243 12.9459 9.79822 13.3976 9.12291C13.8494 8.44759 14.0905 7.65343 14.0905 6.84099C14.0905 5.75493 13.66 4.71314 12.8933 3.9438C12.1266 3.17446 11.0862 2.7403 10 2.7364Z" fill="#121212"/>
            </svg>
          </div>
        </div>
      </div>

      <div
        className="no-scrollbar"
        onWheel={onWheelX}
        style={{ display: 'flex', gap: 8, overflowX: 'auto', overflowY: 'hidden', paddingLeft: 20, paddingRight: 20, paddingBottom: 4, scrollbarWidth: 'none' } as React.CSSProperties}
      >
        <AccountCard logo={<BankLogo bank="galicia" size={40} />} bankName="Galicia"        amount="239.500,50" accountType="CA" last4="1234" starred />
        <AccountCard logo={<BnaBankCircle size={40} />}           bankName="Banco Nacional"  amount="93.500,50"  accountType="CA" last4="1234" />
        <AccountCard logo={<BnaBankCircle size={40} />}           bankName="Banco Ciudad"    amount="12.000,00"  accountType="CA" last4="5678" />
      </div>
    </div>
  )
}

// ── Transactional Panel ───────────────────────────────────────────────────────
// Secondary buttons: border #008859 (green), per Figma design
function TransactionalPanel({ onPagar }: { onPagar: () => void }) {
  return (
    <div style={{ padding: '20px 20px 0' }}>
      {/* Row 1: Enviar + Pagar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
        {/* Enviar — blue, decorative */}
        <div style={{
          flex: 1, height: 56, borderRadius: RADIUS.button,
          background: BLUE,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <ArrowUpIcon />
          <span style={{ fontSize: 16, fontWeight: 500, fontFamily: FONT.body, color: '#fff' }}>Enviar</span>
        </div>

        {/* Pagar — green, the only interactive element */}
        <ModoButton onClick={onPagar} width="50%" icon={<QRIcon />}>Pagar</ModoButton>
      </div>

      {/* Row 2: Ghost outline buttons — green border, per Figma */}
      <div style={{ display: 'flex', gap: 8 }}>
        {([
          { icon: <LinkIcon />,    label: 'Pedir'    },
          { icon: <RechargeIcon />, label: 'Recargas' },
          { icon: <InviteIcon />,  label: 'Invitar'  },
        ] as const).map(({ icon, label }) => (
          <div key={label} style={{
            flex: 1, height: 48, borderRadius: RADIUS.button,
            border: `1px solid ${GREEN}`,
            background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            color: COLOR.textDark,
          }}>
            {icon}
            <span style={{ fontSize: 12, fontWeight: 500, fontFamily: FONT.body }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Promo cards ───────────────────────────────────────────────────────────────
const PROMO_IMAGES = [
  '/loyalty-nav/promo-1.png',
  '/loyalty-nav/promo-2.png',
  '/loyalty-nav/promo-3.png',
  '/loyalty-nav/promo-4.png',
  '/loyalty-nav/promo-5.png',
]

function PromosSection() {
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ padding: '0 20px', marginBottom: 14 }}><SectionLabel>Tus Promociones</SectionLabel></div>
      <div
        className="no-scrollbar"
        onWheel={onWheelX}
        style={{ display: 'flex', gap: 8, overflowX: 'auto', overflowY: 'hidden', paddingLeft: 20, paddingRight: 20, scrollbarWidth: 'none' } as React.CSSProperties}
      >
        {PROMO_IMAGES.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            style={{ width: 350, minWidth: 350, height: 116, borderRadius: 20, display: 'block', flexShrink: 0, objectFit: 'cover' }}
          />
        ))}
      </div>
    </div>
  )
}


function FeedSection() {
  return (
    <div style={{ padding: '24px 20px 0' }}>
      <SectionLabel>Tu Actividad</SectionLabel>
      <div style={{ marginTop: 4 }}>
        <ActivityRow
          variant="reintegro"
          avatar={<RewardsGemIcon size={48} gemSize={24} />}
          name="Promo Levis Store FEB23"
          subject="Recibiste" time="1 min"
          amount="+$2.500"
        />
        <ActivityRow
          variant="payment"
          avatar={<LevisAvatar size={48} />}
          name="Levis store"
          subject="Pagaste" time="1 min"
          amount="-$10.000"
          cashbackTag="$2.500 de REINTEGRO"
        />
        <ActivityRow
          variant="payment"
          avatar={<McDonaldsAvatar size={48} />}
          name="McDonalds"
          subject="Pagaste" time="10:30"
          amount="-$2.950"
        />
        <ActivityRow
          variant="transfer"
          avatar={<img src="/loyalty-nav/avatar-santiago.png" alt="Santiago" style={{ width: 48, height: 48, flexShrink: 0 }} />}
          name="Santiago Duran"
          subject="Enviaste" time="10:00"
          amount="-$3.400"
        />
        <ActivityRow
          variant="transfer"
          avatar={<img src="/loyalty-nav/avatar-fernando.png" alt="Fernando" style={{ width: 48, height: 48, flexShrink: 0, borderRadius: '50%', objectFit: 'cover' }} />}
          name="Fernando Lopez"
          subject="Recibiste" time="Ayer"
          amount="+$5.000"
        />
        <ActivityRow
          variant="payment"
          avatar={<LevisAvatar size={48} />}
          name="Levis store"
          subject="Pagaste" time="Ayer"
          amount="-$22.000"
          cashbackTag="$6.600 de REINTEGRO"
        />
        <ActivityRow
          variant="transfer"
          avatar={<img src="/loyalty-nav/avatar-cris.jpg" alt="Cris" style={{ width: 48, height: 48, flexShrink: 0, borderRadius: '50%', objectFit: 'cover' }} />}
          name="Cris Lemoin"
          subject="Enviaste" time="Ayer"
          amount="-$8.500"
        />
        <ActivityRow
          variant="payment"
          avatar={<McDonaldsAvatar size={48} />}
          name="McDonalds"
          subject="Pagaste" time="Lun"
          amount="-$1.800"
        />
        <ActivityRow
          variant="transfer"
          avatar={<img src="/loyalty-nav/avatar-santiago.png" alt="Santiago" style={{ width: 48, height: 48, flexShrink: 0 }} />}
          name="Santiago Duran"
          subject="Recibiste" time="Lun"
          amount="+$2.200"
        />
      </div>
    </div>
  )
}

// ── Loading Screen ────────────────────────────────────────────────────────────
function LoadingScreen({ onDone, noAutoAdvance }: { onDone: () => void; noAutoAdvance?: boolean }) {
  useEffect(() => {
    if (noAutoAdvance) return
    const t = setTimeout(onDone, 2000)
    return () => clearTimeout(t)
  }, [onDone, noAutoAdvance])
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <motion.img
        src="/logos/modo-loader.svg"
        alt=""
        style={{ width: 70, height: 70 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
      />
      <span style={{ color: '#121212', fontSize: 16, fontWeight: 500, fontFamily: FONT.body, lineHeight: '22px', textAlign: 'center', whiteSpace: 'pre-line' }}>
        {'Buscando posibles promociones\ny beneficios para este pago'}
      </span>
    </div>
  )
}

// ── Subscription Screen ───────────────────────────────────────────────────────
function SubscriptionScreen({ onContinue, onLater }: { onContinue: () => void; onLater: () => void }) {
  const [accepted, setAccepted] = useState(false)

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#031061', overflow: 'hidden' }}>

      {/* Top banner image — offset 40px to clear the status bar bg */}
      <img
        src="/loyalty-nav/subscription-banner.png"
        alt=""
        style={{ position: 'absolute', top: 40, left: 0, right: 0, width: '100%', height: 241, objectFit: 'cover', pointerEvents: 'none' }}
      />


      {/* Main content — scrollable, starts below shifted banner */}
      <div className="no-scrollbar" style={{ position: 'absolute', top: 281, left: 0, right: 0, bottom: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 0 }}>

        {/* Animated GIF — ON logo with stars */}
        <img
          src="/loyalty-nav/subscription-on-logo.gif"
          alt="ON AXION"
          style={{ width: 241, height: 200, objectFit: 'contain', flexShrink: 0 }}
        />

        {/* Text block */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
          <span style={{ color: '#fff', fontSize: 20, fontWeight: 700, fontFamily: FONT.body, lineHeight: '28px', textAlign: 'center' }}>
            Subite a ON
          </span>
          <div style={{ background: '#f839af', borderRadius: 8, padding: '10px 8px', height: 28, display: 'flex', alignItems: 'center', boxSizing: 'border-box' }}>
            <span style={{ color: '#fff', fontSize: 12, fontWeight: 700, fontFamily: FONT.promo, lineHeight: '14px', textAlign: 'center', whiteSpace: 'nowrap' }}>
              ¡SUB&Iacute; DE NIVEL Y APROVECH&Aacute; DESCUENTOS!
            </span>
          </div>
          <span style={{ color: '#fff', fontSize: 16, fontWeight: 400, fontFamily: FONT.body, lineHeight: '22px', textAlign: 'center', whiteSpace: 'pre-line' }}>
            {'Sum\u00e1 5 cargas y acced\u00e9 a un\ndescuento en combustible.'}
          </span>
        </div>

        {/* Spacer to push bottom content down */}
        <div style={{ flex: 1, minHeight: 24 }} />

        {/* Bottom: checkbox + buttons */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 24 }}>
          {/* Checkbox row */}
          <div style={{ padding: '0 32px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <button
              onClick={() => setAccepted(a => !a)}
              style={{ width: 20, height: 20, flexShrink: 0, marginTop: 1, borderRadius: 2, border: `1.5px solid ${accepted ? '#f839af' : '#d0d0d0'}`, background: accepted ? '#f839af' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              aria-checked={accepted}
              role="checkbox"
            >
              {accepted && (
                <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                  <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <span style={{ color: '#fff', fontSize: 14, fontFamily: FONT.body, lineHeight: '20px', flex: 1 }}>
              Acepto los <strong>t&eacute;rminos y condiciones</strong> y <strong>pol&iacute;ticas de privacidad</strong> del programa ON y MODO.
            </span>
          </div>

          {/* Buttons */}
          <div style={{ padding: '0 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <button
              onClick={onContinue}
              disabled={!accepted}
              style={{
                width: '100%', height: 58, borderRadius: 18,
                background: 'transparent',
                border: `1px solid ${accepted ? '#f839af' : 'rgba(248,57,175,0.35)'}`,
                color: accepted ? '#fff' : 'rgba(255,255,255,0.4)',
                fontSize: 16, fontFamily: FONT.body, fontWeight: 400,
                cursor: accepted ? 'pointer' : 'default',
                transition: 'border-color 0.2s, color 0.2s',
              }}
            >
              Continuar
            </button>
            <button
              onClick={onLater}
              style={{ width: '100%', height: 40, background: 'none', border: 'none', color: '#fff', fontSize: 16, fontFamily: FONT.body, cursor: 'pointer' }}
            >
              Mejor m&aacute;s tarde
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Payment Screen ────────────────────────────────────────────────────────────

function PaymentScreen({ onBack, onContinue, loyaltyMode = true }: { onBack: () => void; onContinue: () => void; loyaltyMode?: boolean }) {
  const [activeCard, setActiveCard] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startX: number; scrollLeft: number } | null>(null)
  const [grabbing, setGrabbing] = useState(false)

  // Attach move/up listeners to window so drag continues even when pointer
  // moves outside the carousel element (fixes mouse drag on desktop).
  const startDrag = (e: React.MouseEvent) => {
    if (!carouselRef.current) return
    drag.current = { startX: e.pageX, scrollLeft: carouselRef.current.scrollLeft }
    setGrabbing(true)
    // Disable snap while dragging so cards move freely with the pointer
    carouselRef.current.style.scrollSnapType = 'none'

    const onMove = (ev: MouseEvent) => {
      if (!drag.current || !carouselRef.current) return
      ev.preventDefault()
      carouselRef.current.scrollLeft = drag.current.scrollLeft - (ev.pageX - drag.current.startX)
    }
    const onUp = () => {
      drag.current = null
      setGrabbing(false)
      // Re-enable snap on release so it settles on the nearest card
      if (carouselRef.current) carouselRef.current.style.scrollSnapType = 'x mandatory'
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        {/* Top app bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '62px 12px 0', height: 110 }}>
          <button onClick={onBack} style={{ width: 48, height: 48, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Volver">
            <svg width="19.5" height="17" viewBox="0 0 19.5 17" fill="none">
              <path d="M9.56066 0.43934C10.1464 1.02513 10.1464 1.97487 9.56066 2.56066L3.62132 8.5L9.56066 14.4393C10.1464 15.0251 10.1464 15.9749 9.56066 16.5607C8.97487 17.1464 8.02513 17.1464 7.43934 16.5607L0.43934 9.56066C-0.146447 8.97487 -0.146447 8.02513 0.43934 7.43934L7.43934 0.43934C8.02513 -0.146447 8.97487 -0.146447 9.56066 0.43934Z" fillRule="evenodd" clipRule="evenodd" fill="#121212"/>
              <path d="M0 8.5C0 7.67157 0.671573 7 1.5 7H18C18.8284 7 19.5 7.67157 19.5 8.5C19.5 9.32843 18.8284 10 18 10H1.5C0.671573 10 0 9.32843 0 8.5Z" fillRule="evenodd" clipRule="evenodd" fill="#121212"/>
            </svg>
          </button>
          <span style={{ fontSize: 16, fontWeight: 700, fontFamily: FONT.body, lineHeight: '22px', color: '#121212', textAlign: 'center', width: 232 }}>
            Elegir medio de pago
          </span>
          <div style={{ width: 48 }} />
        </div>

        {/* ON Axion banner bar — only when loyalty active */}
        {loyaltyMode && <div style={{ position: 'relative', height: 36, background: '#f7ebf2', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginTop: 4 }}>
          <img src="/loyalty-nav/payment-banner-ilus.png" alt="" style={{ position: 'absolute', left: 0, top: 0, height: 36, width: 45, objectFit: 'cover', pointerEvents: 'none' }} />
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700, fontFamily: FONT.promo, lineHeight: '14px', color: '#121212' }}>Esta compra suma</span>
            <span style={{ fontSize: 12, fontWeight: 700, fontFamily: FONT.promo, lineHeight: '14px', color: '#f839af' }}>1 CARGA</span>
            <span style={{ fontSize: 12, fontWeight: 700, fontFamily: FONT.promo, lineHeight: '14px', color: '#121212' }}>en ON Axion</span>
          </div>
        </div>}
      </div>

      {/* Scrollable body */}
      <div className="no-scrollbar" style={{ position: 'absolute', top: 150, left: 0, right: 0, bottom: 372, overflowY: 'auto' }}>

        {/* Pagando a + monto — white bg masks Te devolveremos sliding behind */}
        <div style={{ padding: '16px 32px 0', position: 'relative', zIndex: 2, background: '#fff' }}>
          {/* Recipient */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                <img src="/loyalty-nav/axion-avatar.png" alt="Axion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 15, fontWeight: 400, fontFamily: FONT.body, lineHeight: '22px', color: '#414141' }}>Pagando a</span>
                <span style={{ fontSize: 16, fontWeight: 500, fontFamily: FONT.body, lineHeight: '22px', color: '#121212', width: 220 }}>Axion Energy</span>
              </div>
            </div>
          </div>

          {/* Monto total */}
          <div style={{ borderTop: '1px solid #eeeeee', paddingTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 16, fontWeight: 500, fontFamily: FONT.body, lineHeight: '22px', color: '#121212' }}>Monto total</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
              <span style={{ fontSize: 20, fontWeight: 700, fontFamily: FONT.body, lineHeight: '28px', color: '#121212' }}>$</span>
              <span style={{ fontSize: 32, fontWeight: 500, fontFamily: FONT.body, lineHeight: '44px', color: '#121212' }}>90.500</span>
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 14, fontWeight: 500, fontFamily: FONT.body, lineHeight: '20px', color: '#121212', marginBottom: 12 }}>
            En 3 x $3.200,33
          </div>
        </div>


      </div>

      {/* Bottom section — carousel + dots + button, anchored to bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', background: '#fff', zIndex: 1, overflow: 'visible' }}>

        {/* Card carousel — mouse draggable */}
        <div
          ref={carouselRef}
          className="no-scrollbar"
          onScroll={(e) => {
            const idx = Math.round(e.currentTarget.scrollLeft / (350 + 8))
            setActiveCard(idx)
          }}
          onMouseDown={startDrag}
          style={{ display: 'flex', gap: 8, overflowX: 'auto', overflowY: 'visible', padding: '28px 20px 0', scrollSnapType: 'x mandatory', cursor: grabbing ? 'grabbing' : 'grab', userSelect: 'none' }}
        >
          {/* Photo cards */}
          {[0,1,2,3,4,5].map(i => (
            <div key={i} style={{ width: 350, minWidth: 350, height: 222, borderRadius: 18, background: '#0d0d0d', flexShrink: 0, position: 'relative', overflow: 'hidden', scrollSnapAlign: 'center' }}>
              <img src={`/loyalty-nav/card-bg-${i}.png`} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: 44, left: 12 }}>
                <span style={{ fontSize: 18, fontWeight: 500, fontFamily: FONT.body, lineHeight: '24px', color: '#fff', letterSpacing: 2 }}>&bull;&bull;&bull; 1234</span>
              </div>
              <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)' }}>
                <span style={{ fontSize: 12, fontWeight: 500, fontFamily: FONT.body, lineHeight: '17px', color: '#fff' }}>Cierra 20/03</span>
              </div>
              <div style={{ position: 'absolute', bottom: 16, right: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 500, fontFamily: FONT.body, lineHeight: '17px', color: '#fff' }}>Cr&eacute;dito</span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots — 6px diameter, 18px gap, color-only transition */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, padding: '12px 0 16px' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ background: i === activeCard ? '#008859' : '#ECECEC' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0 }}
            />
          ))}
        </div>

        {/* Continuar button */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px' }}>
          <button onClick={onContinue} style={{ width: '100%', maxWidth: 350, background: '#008859', border: 'none', borderRadius: 20, padding: '16px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 16, fontWeight: 500, fontFamily: FONT.body, lineHeight: '22px', color: '#fff' }}>Continuar</span>
          </button>
        </div>

        {/* Home indicator */}
        <div style={{ height: 34, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8 }}>
          <div style={{ width: 134, height: 5, background: '#000', borderRadius: 100 }} />
        </div>
      </div>
    </div>
  )
}

// ── Confirm Screen ────────────────────────────────────────────────────────────
function ConfirmScreen({ onBack, onComplete, loyaltyMode = true, autoPlay }: { onBack: () => void; onComplete: () => void; loyaltyMode?: boolean; autoPlay?: boolean }) {
  const [sliderDone, setSliderDone] = useState(false)
  const firedRef = useRef(false)

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', borderRadius: 50, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* Safe area spacer — StatusBar is on PhoneShell, not this screen */}
      <div style={{ height: 62, flexShrink: 0 }} />

      {/* Top app bar */}
      <div style={{ height: 52, display: 'flex', alignItems: 'center', paddingLeft: 12, paddingRight: 12, flexShrink: 0 }}>
        <button onClick={onBack} style={{ width: 48, height: 48, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <BackArrowIcon />
        </button>
        <span style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#121212', fontFamily: FONT.body, lineHeight: '22px' }}>
          Confirmar pago
        </span>
        <div style={{ width: 48, flexShrink: 0 }} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto', padding: '0 20px' }}>

        {/* Amount + installment */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 700, lineHeight: '28px', color: '#121212', fontFamily: FONT.body }}>$</span>
            <span style={{ fontSize: 40, fontWeight: 500, lineHeight: '56px', color: '#121212', fontFamily: FONT.body }}>90.500</span>
          </div>
          <span style={{ fontSize: 14, fontWeight: 500, lineHeight: '20px', color: '#121212', fontFamily: FONT.body }}>
            En 3 x $ 3.200,33
          </span>
        </div>

        {/* Flexible spacer — pushes Pagando a toward center */}
        <div style={{ flex: 1, minHeight: 24 }} />

        {/* Pagando a — centered, text only (no pill) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
          <span style={{ fontSize: 15, fontWeight: 400, lineHeight: '22px', color: GREEN, fontFamily: FONT.body, marginBottom: 2 }}>Pagando a</span>
          <span style={{ fontSize: 16, fontWeight: 500, lineHeight: '22px', color: '#121212', fontFamily: FONT.body, marginBottom: 6 }}>Axion Energy</span>
          {/* Tag_status — loyalty feedback pill, only when loyalty active */}
          {loyaltyMode && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#F7EBF2', borderRadius: 6, padding: '4px 8px' }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                <img src="/loyalty-nav/axion-on-avatar.png" alt="Axion ON" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, lineHeight: '16px', color: '#121212', fontFamily: FONT.promo, whiteSpace: 'nowrap' }}>Suma</span>
              <span style={{ fontSize: 14, fontWeight: 700, lineHeight: '16px', color: '#F839AF', fontFamily: FONT.promo, whiteSpace: 'nowrap' }}>1 CARGA</span>
            </div>
          )}
        </div>

        {/* Drag slider */}
        <ConfirmSlider
          complete={sliderDone}
          autoPlay={autoPlay ?? false}
          onComplete={() => {
            if (firedRef.current) return
            firedRef.current = true
            setSliderDone(true)
            onComplete()
          }}
        />

        {/* Con tu tarjeta — below slider */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 24 }}>
          <span style={{ fontSize: 16, fontWeight: 400, lineHeight: '22px', color: GREEN, fontFamily: FONT.body, marginBottom: 6 }}>Con tu tarjeta</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/logos/visa-logo.svg" alt="Visa" style={{ width: 26, height: 26 }} />
            <span style={{ fontSize: 16, fontWeight: 500, color: '#121212', fontFamily: FONT.body, lineHeight: '22px' }}>Supervielle Crédito · 1234</span>
          </div>
        </div>

        <div style={{ flex: '0 0 24px' }} />
      </div>

      {/* Home indicator */}
      <div style={{ height: 34, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ width: 134, height: 5, background: '#000', borderRadius: 100 }} />
      </div>
    </div>
  )
}

// ── Banner Trigger — "¡Subite a ON!" CTA shown on success when loyalty was skipped ──
function BannerTrigger({ onPress }: { onPress?: () => void }) {
  return (
    <button
      onClick={onPress}
      style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'block' }}
    >
      <div style={{
        background: '#031061',
        borderRadius: 20,
        border: '1px solid rgba(18,18,18,0.05)',
        boxShadow: '0px 4px 4px 0px rgba(18,18,18,0.08)',
        height: 68,
        display: 'flex', alignItems: 'center',
        paddingLeft: 100, paddingRight: 16,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Left image */}
        <div style={{ position: 'absolute', left: -1, top: -1, width: 80, height: 68, overflow: 'hidden' }}>
          <img src="/loyalty-nav/banner-trigger-image.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        {/* Text */}
        <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: '20px', color: '#fff', fontFamily: FONT.body }}>¡Subite a ON!</div>
          <div style={{ fontSize: 13, fontWeight: 400, lineHeight: '19px', color: '#fff', fontFamily: FONT.body, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Suscribite y sumá descuentos</div>
        </div>
        {/* Chevron right */}
        <div style={{ width: 36, height: 36, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M1 1L9 8.5L1 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </button>
  )
}

// ── Retro Success Screen — shown after retroactive ON subscription ─────────────
function RetroSuccessScreen({ onHome }: { onHome: () => void }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#031061', borderRadius: 50, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ height: 62, flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px' }}>
        <img
          src="/loyalty-nav/subscription-on-logo.gif"
          alt="ON AXION"
          style={{ width: 241, height: 200, objectFit: 'contain', marginBottom: 32 }}
        />
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: '28px', color: '#fff', fontFamily: FONT.body, textAlign: 'center', marginBottom: 12 }}>
          ¡Ya sos parte del club ON!
        </div>
        <div style={{ fontSize: 15, fontWeight: 400, lineHeight: '22px', color: 'rgba(255,255,255,0.7)', fontFamily: FONT.body, textAlign: 'center' }}>
          Tu pago fue acreditado y la carga ya fue sumada a tu cuenta.
        </div>
      </div>
      <div style={{ width: '100%', padding: '0 20px 12px' }}>
        <button
          onClick={onHome}
          style={{ width: '100%', background: '#F839AF', border: 'none', borderRadius: 20, padding: '16px 0', color: '#fff', fontSize: 16, fontWeight: 500, fontFamily: FONT.body, cursor: 'pointer' }}
        >
          Ir al Inicio
        </button>
      </div>
      <div style={{ height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ width: 134, height: 5, background: 'rgba(255,255,255,0.4)', borderRadius: 100 }} />
      </div>
    </div>
  )
}

// ── Success Screen ─────────────────────────────────────────────────────────────
function SuccessScreen({ onHome, onSubscribe, loyaltyMode = true }: { onHome: () => void; onSubscribe?: () => void; loyaltyMode?: boolean }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: COLOR.green, borderRadius: 50, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Safe area spacer — global PhoneShell StatusBar handles color, no internal StatusBar needed */}
      <div style={{ height: 62, flexShrink: 0 }} />

      {/* Content — mirrors propina green success screen */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>

        {/* Checkmark */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
          <SuccessCheckmark autoPlay delay={0} />
        </div>

        {/* Merchant row */}
        <div style={{ marginTop: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
              <img src="/loyalty-nav/axion-avatar.png" alt="Axion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, fontWeight: 400, lineHeight: '22px', fontFamily: FONT.body }}>Pagaste a</div>
              <div style={{ color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: '22px', fontFamily: FONT.body }}>Axion Energy</div>
            </div>
            {loyaltyMode && <DiamondTrio />}
          </div>
          <div style={{ height: '0.5px', background: 'rgba(245,245,245,0.7)', margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: '22px', fontFamily: FONT.body }}>Total</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ color: '#fff', fontSize: 20, fontWeight: 700, lineHeight: '28px', fontFamily: FONT.body }}>$</span>
              <span style={{ color: '#fff', fontSize: 32, fontWeight: 500, lineHeight: '44px', fontFamily: FONT.body }}>90.500</span>
            </div>
          </div>
        </div>

        {/* Sumaste — only when loyalty active, sits right after Total */}
        {loyaltyMode && (
          <div style={{ marginTop: 16 }}>
            <div style={{ background: 'rgba(18,18,18,0.2)', borderRadius: '20px 0 18px 20px', padding: 8, display: 'flex', alignItems: 'center', gap: 8, height: 48 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                <img src="/loyalty-nav/axion-on-avatar.png" alt="Axion ON" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ flex: 1, color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: '16px', fontFamily: FONT.promo }}>Sumaste</span>
              <div style={{ background: '#F839AF', borderRadius: '15px 15px 15px 0', padding: '0 12px', height: 32, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <span style={{ color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: '16px', fontFamily: FONT.promo }}>1 CARGA</span>
              </div>
            </div>
          </div>
        )}

        {/* Con tu tarjeta */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '100%' }}>
            <div style={{ color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: '22px', marginBottom: 8, fontFamily: FONT.body }}>Con tu tarjeta</div>
            <div style={{ border: '0.5px solid #f8f8f8', borderRadius: 20, display: 'flex', alignItems: 'center', paddingLeft: 24, paddingRight: 10, gap: 8, height: 60 }}>
              <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <img src="/logos/visa-logo.svg" alt="Visa" style={{ width: 26, height: 26 }} />
              </div>
              <span style={{ color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: '22px', fontFamily: FONT.body }}>Supervielle Crédito · 1234</span>
            </div>
          </div>
        </div>

        {/* BannerTrigger — 32px above Comprobante, only when loyalty was skipped */}
        {!loyaltyMode && (
          <div style={{ marginBottom: 32 }}>
            <BannerTrigger onPress={onSubscribe} />
          </div>
        )}

        {/* Buttons */}
        <div style={{ marginTop: 0, paddingBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, width: '100%' }}>
            <button style={{ flex: 1, background: 'rgba(18,18,18,0.2)', border: 'none', borderRadius: 20, padding: '10px 0', color: '#fff', fontSize: 16, fontWeight: 500, fontFamily: "'Red Hat Display', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <ReceiptIcon /><span>Comprobante</span>
            </button>
          </div>
          <button onClick={onHome} style={{ width: '100%', background: 'transparent', border: 'none', padding: '9px 0', color: '#fff', fontSize: 16, fontWeight: 500, fontFamily: "'Red Hat Display', sans-serif", cursor: 'pointer' }}>
            Ir al Inicio
          </button>
        </div>
      </div>

      {/* Home indicator */}
      <div style={{ height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ width: 134, height: 5, background: 'rgba(255,255,255,0.5)', borderRadius: 100 }} />
      </div>
    </div>
  )
}

// ── Scanner QR Screen ─────────────────────────────────────────────────────────
function ScannerScreen({ onBack, onScanned, noAutoAdvance }: { onBack: () => void; onScanned: () => void; noAutoAdvance?: boolean }) {
  useEffect(() => {
    if (noAutoAdvance) return
    const t = setTimeout(onScanned, 2000)
    return () => clearTimeout(t)
  }, [onScanned, noAutoAdvance])
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', overflow: 'hidden' }}>

      {/* Top app bar: back + title (sits below status bar layer) */}
      <div style={{ position: 'absolute', top: 56, left: 32, right: 32, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          onClick={onBack}
          style={{ width: 48, height: 48, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
          aria-label="Volver"
        >
          <svg width="19.5" height="17" viewBox="0 0 19.5 17" fill="none">
            <path d="M9.56066 0.43934C10.1464 1.02513 10.1464 1.97487 9.56066 2.56066L3.62132 8.5L9.56066 14.4393C10.1464 15.0251 10.1464 15.9749 9.56066 16.5607C8.97487 17.1464 8.02513 17.1464 7.43934 16.5607L0.43934 9.56066C-0.146447 8.97487 -0.146447 8.02513 0.43934 7.43934L7.43934 0.43934C8.02513 -0.146447 8.97487 -0.146447 9.56066 0.43934Z" fillRule="evenodd" clipRule="evenodd" fill="white"/>
            <path d="M0 8.5C0 7.67157 0.671573 7 1.5 7H18C18.8284 7 19.5 7.67157 19.5 8.5C19.5 9.32843 18.8284 10 18 10H1.5C0.671573 10 0 9.32843 0 8.5Z" fillRule="evenodd" clipRule="evenodd" fill="white"/>
          </svg>
        </button>
        <span style={{ color: '#fff', fontSize: 16, fontWeight: 700, fontFamily: FONT.body, flex: 1, textAlign: 'center' }}>
          Escaneá el QR para pagar
        </span>
        <div style={{ width: 48 }} />
      </div>

      {/* QR code — centered on Y axis */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 240, height: 240, borderRadius: 20, overflow: 'hidden', background: '#fff' }}>
        <img src="/loyalty-nav/qr-code.png" alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Text + buttons — anchored below QR center, keeping gap: 48 spacing */}
      <div style={{ position: 'absolute', top: 'calc(50% + 120px + 48px)', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 48 }}>
        {/* Instruction text */}
        <span style={{ color: '#fff', fontSize: 16, fontWeight: 500, fontFamily: FONT.body, lineHeight: '22px', textAlign: 'center', whiteSpace: 'pre-line' }}>
          {'Asegurate de enfocar bien\nla cámara sobre el código'}
        </span>

        {/* Lantern — green circle, centered */}
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="13.5" height="20.2" viewBox="0 0 13.4786 20.2189" fill="none">
            <path d="M2.53632 9.03428C2.53629 9.97711 2.81004 10.8997 3.32432 11.6899C3.83861 12.4802 4.11236 13.4028 4.11233 14.3456V17.5927C4.11233 18.2892 4.38906 18.9572 4.88166 19.4497C5.37426 19.9422 6.04236 20.2189 6.739 20.2189C7.43564 20.2189 8.10374 19.9422 8.59634 19.4497C9.08893 18.9572 9.36567 18.2892 9.36567 17.5927V14.3445C9.36564 13.4017 9.63939 12.4792 10.1537 11.6889C10.6678 10.8989 10.9415 9.97675 10.9417 9.03428V5.58234H2.53632V9.03428ZM4.11233 7.15809H9.36567V9.03428C9.36629 9.67207 9.1812 10.2962 8.83298 10.8306C8.15154 11.8759 7.78904 13.0968 7.78967 14.3445V17.5927C7.78967 17.8713 7.67897 18.1385 7.48193 18.3355C7.2849 18.5325 7.01765 18.6432 6.739 18.6432C6.46034 18.6432 6.1931 18.5325 5.99606 18.3355C5.79903 18.1385 5.68833 17.8713 5.68833 17.5927V14.3445C5.68917 13.0965 5.32665 11.8751 4.64502 10.8296C4.2968 10.2952 4.11171 9.67102 4.11233 9.03323V7.15809Z" fill="white"/>
            <path d="M7.52688 1.83867V0.788002C7.52688 0.3528 7.17408 0 6.73888 0C6.30367 0 5.95087 0.352801 5.95087 0.788002V1.83867C5.95087 2.27387 6.30367 2.62667 6.73888 2.62667C7.17408 2.62667 7.52688 2.27387 7.52688 1.83867Z" fill="white"/>
            <path d="M11.8069 1.96056L11.0639 2.70343C10.7561 3.01114 10.7561 3.51004 11.0639 3.81775C11.3717 4.12546 11.8706 4.12545 12.1784 3.81775L12.9214 3.07487C13.2291 2.76716 13.2291 2.26827 12.9214 1.96056C12.6136 1.65285 12.1146 1.65285 11.8069 1.96056Z" fill="white"/>
            <path d="M2.41473 2.70473L1.67174 1.96186C1.36398 1.65415 0.865005 1.65415 0.557247 1.96186C0.249488 2.26957 0.249488 2.76846 0.557247 3.07617L1.30024 3.81904C1.608 4.12675 2.10698 4.12675 2.41474 3.81904C2.72249 3.51133 2.72249 3.01244 2.41473 2.70473Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Home indicator */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 34, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8 }}>
        <div style={{ width: 134, height: 5, background: '#fff', borderRadius: 100, opacity: 0.6 }} />
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function LoyaltyDemo() {
  const prefersReducedMotion = useReducedMotion()
  const [screen, setScreen] = useState<'home' | 'scanner' | 'loading' | 'subscription' | 'payment' | 'confirm' | 'success' | 'retro-subscribe' | 'retro-success'>('home')
  const [showProcessing, setShowProcessing] = useState(false)
  const [confirmKey, setConfirmKey] = useState(0)
  const [loyaltySkipped, setLoyaltySkipped] = useState(false)

  const isEmbed = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('embed')

  // When true the current screen was set by a scroll-driven postMessage jump,
  // so auto-advance timers on scanner/loading are suppressed.
  // Resets to false whenever the user navigates by tapping buttons.
  const isScrollJumped = useRef(false)

  // confirmAutoPlay: true when scroll drives the slider on the confirm screen
  const [confirmAutoPlay, setConfirmAutoPlay] = useState(false)

  // Set screen via user interaction (re-enables auto-advance timers)
  const setScreenByUser = useCallback((s: Parameters<typeof setScreen>[0]) => {
    isScrollJumped.current = false
    setScreen(s)
  }, [])

  // Jump to a step via postMessage (disables auto-advance timers)
  // 0=home  1=scanner  2=loading  3=subscription  4=payment  5=confirm  6=success
  const jumpToLoyaltyStep = useCallback((step: number) => {
    isScrollJumped.current = true
    setShowProcessing(false)
    setLoyaltySkipped(false)
    setConfirmAutoPlay(false)
    if      (step <= 0) setScreen('home')
    else if (step === 1) setScreen('scanner')
    else if (step === 2) setScreen('loading')
    else if (step === 3) setScreen('subscription')
    else if (step === 4) setScreen('payment')
    else if (step === 5) { setConfirmKey(k => k + 1); setScreen('confirm') }
    else                  setScreen('success')
  }, [])

  // Emit current step to parent so annotations stay in sync
  // 0=home  1=scanner  2=loading  3=subscription  4=payment  5=confirm  6=success
  useEffect(() => {
    if (!isEmbed) return
    const stepMap: Partial<Record<typeof screen, number>> = {
      home: 0, scanner: 1, loading: 2,
      subscription: 3, 'retro-subscribe': 3,
      payment: 4, confirm: 5,
      success: 6, 'retro-success': 6,
    }
    window.parent.postMessage({ type: 'loyalty-step', step: stepMap[screen] ?? 0 }, '*')
  }, [screen, isEmbed])

  // Receive commands from the parent page
  useEffect(() => {
    if (!isEmbed) return
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'loyalty-jump' && typeof e.data.step === 'number') {
        jumpToLoyaltyStep(e.data.step)
      }
      if (e.data?.type === 'loyalty-slider-go') {
        setConfirmAutoPlay(true)
      }
      if (e.data?.type === 'loyalty-complete') {
        // Scroll-driven fast-path: skip the 2-second processing overlay
        setShowProcessing(false)
        setScreen('success')
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [isEmbed, jumpToLoyaltyStep])

  const contentAnim = prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, ease: 'easeOut' } }

  const slideVariants = {
    enter:  { x: '100%', opacity: 1 },
    center: { x: 0,      opacity: 1 },
    exit:   { x: '100%', opacity: 1 },
  }

  const shellContent = (
    <PhoneShell background="#ffffff">
        <StatusBar onLight={screen === 'home' || screen === 'loading' || screen === 'payment' || screen === 'confirm'} />

        {/* Home scroll occlusion — white background pinned behind status bar so home content can't scroll into it */}
        {screen === 'home' && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 62, background: '#fff', zIndex: 198, pointerEvents: 'none' }} />
        )}

        {/* Scrollable home content */}
        <motion.div
          className="no-scrollbar"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflowY: 'auto', overflowX: 'clip', scrollbarWidth: 'none' } as React.CSSProperties}
          {...contentAnim}
        >
          <div style={{ height: 62, flexShrink: 0 }} />
          <TopAppBar avatarSrc="/loyalty-nav/avatar-cris.jpg" />
          <CuentasSection />
          <TransactionalPanel onPagar={() => { setConfirmAutoPlay(false); setScreenByUser('scanner') }} />
          <PromosSection />
          <FeedSection />
          <div style={{ height: 128 }} />
        </motion.div>

        <BottomNav />

        {/* Scanner + loading screens — slide over home */}
        <AnimatePresence>
          {screen === 'scanner' && (
            <motion.div
              key="scanner"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 100 }}
            >
              <ScannerScreen
                noAutoAdvance={isEmbed && isScrollJumped.current}
                onBack={() => setScreenByUser('home')}
                onScanned={() => setScreenByUser('loading')}
              />
            </motion.div>
          )}
          {screen === 'loading' && (
            <motion.div
              key="loading"
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ position: 'absolute', inset: 0, zIndex: 101 }}
            >
              <LoadingScreen
                onDone={() => setScreenByUser('subscription')}
              />
            </motion.div>
          )}
          {screen === 'subscription' && (
            <motion.div
              key="subscription"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 102 }}
            >
              <SubscriptionScreen
                onContinue={() => { setLoyaltySkipped(false); setScreenByUser('payment') }}
                onLater={() => { setLoyaltySkipped(true); setScreenByUser('payment') }}
              />
            </motion.div>
          )}
          {screen === 'payment' && (
            <motion.div
              key="payment"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 103 }}
            >
              <PaymentScreen
                loyaltyMode={!loyaltySkipped}
                onBack={() => setScreenByUser('subscription')}
                onContinue={() => { setConfirmKey(k => k + 1); setScreenByUser('confirm') }}
              />
            </motion.div>
          )}
          {screen === 'confirm' && (
            <motion.div
              key={`confirm-${confirmKey}`}
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 104 }}
            >
              <ConfirmScreen
                loyaltyMode={!loyaltySkipped}
                autoPlay={confirmAutoPlay}
                onBack={() => setScreenByUser('payment')}
                onComplete={() => {
                  setShowProcessing(true)
                  setTimeout(() => {
                    setScreen('success')
                    setTimeout(() => setShowProcessing(false), 150)
                  }, 2000)
                }}
              />
            </motion.div>
          )}
          {screen === 'success' && (
            <motion.div
              key="success"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 105 }}
            >
              <SuccessScreen
                loyaltyMode={!loyaltySkipped}
                onHome={() => {
                  if (isEmbed) window.parent.postMessage({ type: 'loyalty-restart' }, '*')
                  setScreenByUser('home')
                }}
                onSubscribe={() => setScreenByUser('retro-subscribe')}
              />
            </motion.div>
          )}
          {screen === 'retro-subscribe' && (
            <motion.div
              key="retro-subscribe"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 106 }}
            >
              <SubscriptionScreen
                onContinue={() => { setLoyaltySkipped(false); setScreenByUser('retro-success') }}
                onLater={() => setScreenByUser('home')}
              />
            </motion.div>
          )}
          {screen === 'retro-success' && (
            <motion.div
              key="retro-success"
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : 'enter'}
              animate={prefersReducedMotion ? undefined : 'center'}
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{ position: 'absolute', inset: 0, zIndex: 107 }}
            >
              <RetroSuccessScreen onHome={() => setScreenByUser('home')} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Processing overlay — fades over confirm while success slides in behind */}
        <AnimatePresence>
          {showProcessing && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ position: 'absolute', inset: 0, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 50, zIndex: 110 }}
            >
              <motion.img
                src="/logos/modo-loader.svg"
                alt=""
                style={{ width: 70, height: 70 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </PhoneShell>
  )

  if (isEmbed) return shellContent

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a1a', padding: '40px 20px' }}>
      {shellContent}
    </div>
  )
}

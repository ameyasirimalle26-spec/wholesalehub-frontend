import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const HELLOS = ['Hello! 👋', 'Welcome!', 'Let’s source! ✨', 'Cool choice 😎', 'Shake on it! 🤝']
const GESTURES = ['wave', 'shake', 'open']

export default function Global3DGuide() {
  const [scrollY, setScrollY] = useState(0)
  const [hello, setHello] = useState('Hello! 👋')
  const [showHello, setShowHello] = useState(false)
  const [gesture, setGesture] = useState('wave')
  const location = useLocation()

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrollY(window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const gestureTimer = window.setInterval(() => {
      setGesture(current => GESTURES[(GESTURES.indexOf(current) + 1) % GESTURES.length])
    }, 5200)

    const helloTimer = window.setInterval(() => {
      setHello(HELLOS[Math.floor(Math.random() * HELLOS.length)])
      setShowHello(true)
      window.setTimeout(() => setShowHello(false), 2400)
    }, 8500)

    const first = window.setTimeout(() => setShowHello(true), 1400)
    const hide = window.setTimeout(() => setShowHello(false), 3800)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.clearInterval(gestureTimer)
      window.clearInterval(helloTimer)
      window.clearTimeout(first)
      window.clearTimeout(hide)
    }
  }, [])

  const travel = Math.min(190, scrollY * 0.105)
  const tilt = Math.sin(scrollY / 180) * 5
  const wave = Math.sin(scrollY / 70) * 10
  const pageName = location.pathname.includes('seller') ? 'SELLER' : location.pathname.includes('admin') ? 'ADMIN' : location.pathname.includes('products/') ? 'PRODUCT' : location.pathname.includes('login') || location.pathname.includes('signup') ? 'WELCOME' : 'BUY • SELL'

  return (
    <aside className="global-3d-guide" aria-hidden="true">
      <div className="global-guide-glow" />
      <div
        className={`global-guide-stage gesture-${gesture}`}
        style={{
          transform: `translate3d(0, ${travel}px, 0) rotate(${tilt}deg)`,
          '--guide-wave': `${wave}deg`,
        }}
      >
        <div className={`global-speech ${showHello ? 'is-visible' : ''}`}>{hello}</div>
        <div className="global-guide-ring" />
        <div className="global-guide-shadow" />

        <div className="global-person">
          <div className="global-head">
            <div className="global-hair" />
            <span className="global-ear global-ear-left" />
            <span className="global-ear global-ear-right" />
            <span className="global-eye global-eye-left" />
            <span className="global-eye global-eye-right" />
            <span className="global-brow global-brow-left" />
            <span className="global-brow global-brow-right" />
            <span className="global-nose" />
            <span className="global-smile" />
          </div>
          <div className="global-neck" />
          <div className="global-shirt"><span>WH</span></div>

          <div className="global-arm global-arm-left">
            <span className="global-elbow" />
            <span className="global-hand"><i /><i /><i /><i /></span>
          </div>
          <div className="global-arm global-arm-right">
            <span className="global-elbow" />
            <span className="global-hand"><i /><i /><i /><i /></span>
          </div>

          <div className="global-leg global-leg-left"><span /></div>
          <div className="global-leg global-leg-right"><span /></div>
        </div>

        <div className="global-tag global-tag-left">{gesture === 'shake' ? 'SHAKE 🤝' : gesture === 'open' ? 'WELCOME' : 'BUY BULK'}</div>
        <div className="global-tag global-tag-right">{pageName}</div>
      </div>
      <div className="global-guide-label"><b>WH</b><span>LIVE GUIDE</span></div>
    </aside>
  )
}

import { useEffect, useState } from 'react'

export default function WholesaleShowcase() {
  const [hello, setHello] = useState(false)

  useEffect(() => {
    let timeout
    const schedule = () => {
      timeout = window.setTimeout(() => {
        setHello(true)
        window.setTimeout(() => setHello(false), 2600)
        schedule()
      }, 6500 + Math.random() * 4500)
    }
    schedule()
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <div className="wholesale-showcase" aria-hidden="true">
      <div className="showcase-halo" />
      <div className="showcase-floor" />
      <div className="showcase-item item-box">WHOLESALE<span>BOX</span></div>
      <div className="showcase-item item-bag">BULK<span>STOCK</span></div>
      <div className="showcase-item item-cube">₹</div>
      <div className="showcase-person">
        <div className={`speech-bubble ${hello ? 'is-visible' : ''}`}>Hello! 👋</div>
        <div className="showcase-head">
          <div className="showcase-hair" />
          <span className="showcase-eye eye-a" />
          <span className="showcase-eye eye-b" />
          <span className="showcase-mouth" />
        </div>
        <div className="showcase-neck" />
        <div className="showcase-shirt"><span>WH</span></div>
        <div className="showcase-arm showcase-arm-left"><span className="showcase-hand" /></div>
        <div className="showcase-arm showcase-arm-right"><span className="showcase-hand" /></div>
        <div className="showcase-leg showcase-leg-left"><span className="showcase-shoe" /></div>
        <div className="showcase-leg showcase-leg-right"><span className="showcase-shoe" /></div>
      </div>
      <div className="showcase-label"><b>LIVE SOURCING</b><span>motion • depth • trade</span></div>
    </div>
  )
}

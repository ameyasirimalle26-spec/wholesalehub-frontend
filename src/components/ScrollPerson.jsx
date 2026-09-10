import { useEffect, useState } from 'react'

export default function ScrollPerson() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrollY(window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const progress = Math.min(1, scrollY / 650)
  const tilt = Math.sin(scrollY / 120) * 4
  const handWave = Math.sin(scrollY / 75) * 18

  return (
    <div className="scroll-person-scene" aria-hidden="true">
      <div className="person-glow" />
      <div
        className="person-stage"
        style={{
          '--person-y': `${progress * 38}px`,
          '--person-tilt': `${tilt}deg`,
          '--hand-wave': `${handWave}deg`,
        }}
      >
        <div className="person-shadow" />
        <div className="person-body">
          <div className="person-head">
            <div className="person-hair" />
            <span className="person-eye eye-one" />
            <span className="person-eye eye-two" />
            <span className="person-smile" />
          </div>
          <div className="person-neck" />
          <div className="person-torso">
            <span className="person-logo">WH</span>
          </div>
          <div className="person-arm arm-left"><span className="person-hand" /></div>
          <div className="person-arm arm-right"><span className="person-hand" /></div>
          <div className="person-leg leg-left"><span className="person-shoe" /></div>
          <div className="person-leg leg-right"><span className="person-shoe" /></div>
        </div>
        <div className="person-bubble bubble-one">SOURCE</div>
        <div className="person-bubble bubble-two">SCALE</div>
      </div>
      <div className="scroll-person-caption">
        <span>SCROLL TO MOVE</span>
        <i />
      </div>
    </div>
  )
}

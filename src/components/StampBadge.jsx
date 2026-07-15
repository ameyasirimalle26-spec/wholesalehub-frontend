const TONES = {
  brass: 'text-brassDark',
  teal: 'text-teal',
  brick: 'text-brick',
  ink: 'text-inkSoft',
}

export default function StampBadge({ children, tone = 'ink' }) {
  return <span className={`stamp ${TONES[tone] || TONES.ink}`}>{children}</span>
}

// Maps common backend status strings to a sensible tone automatically
export function statusTone(status) {
  const positive = ['ACCEPTED', 'DELIVERED', 'PAID', 'CONFIRMED', 'RESPONDED']
  const negative = ['REJECTED', 'CANCELLED', 'FAILED', 'EXPIRED']
  if (positive.includes(status)) return 'teal'
  if (negative.includes(status)) return 'brick'
  return 'brass'
}

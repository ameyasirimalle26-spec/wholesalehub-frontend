const imageMap = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
]

export default function ProductVisual({ product, large = false }) {
  const index = Number(product?.id || 0) % imageMap.length
  return (
    <div className={`product-visual ${large ? 'product-visual-lg' : ''}`}>
      <div className="product-visual-glow" />
      <img
        src={imageMap[index]}
        alt={product?.name || 'Wholesale product'}
        loading="lazy"
      />
      <div className="product-visual-floor" />
      <span className="product-visual-tag">WHOLESALE / {product?.unit || 'UNIT'}</span>
    </div>
  )
}

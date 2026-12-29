import { useState } from 'react'

export default function ProductVisual({ product, large = false }) {
  return (
    <ProductImage
      key={`${product?.id}-${product?.imageUrl}`}
      product={product}
      large={large}
    />
  )
}

function ProductImage({ product, large }) {
  const [failed, setFailed] = useState(false)

  const imageUrl = product?.imageUrl?.trim()

  // Preserve the existing homepage featured image.
  const featuredImage =
    'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85'

  const displayImage =
    imageUrl ||
    (product?.name === 'Featured wholesale goods' ? featuredImage : '')

  return (
    <div
      className={`product-visual ${large ? 'product-visual-lg' : ''}`}
    >
      <div className="product-visual-glow" />

      {displayImage && !failed ? (
        <img
          src={displayImage}
          alt={product?.name || 'Wholesale product'}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm">
          Image unavailable
        </div>
      )}

      <div className="product-visual-floor" />

      <span className="product-visual-tag">
        WHOLESALE / {product?.unit || 'UNIT'}
      </span>
    </div>
  )
}
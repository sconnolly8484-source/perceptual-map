import { forwardRef, useRef, useState, useCallback, useEffect } from 'react'

const PADDING = 40 // px padding for axis labels

const PerceptualMap = forwardRef(function PerceptualMap(
  { axes, brands, placedBrands, onPlaceBrand, onRemoveBrand, showAnswerKey, answerKey },
  ref
) {
  const dropRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)
  const [draggingPlaced, setDraggingPlaced] = useState(null)

  // Convert pixel coords within drop zone to percentage
  function pixelToPercent(clientX, clientY) {
    const rect = dropRef.current.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    const y = (1 - (clientY - rect.top) / rect.height) * 100
    return {
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    }
  }

  // ===== HTML5 Drag & Drop for desktop =====
  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setDragOver(false)
  }, [])

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragOver(false)
      const brandId = e.dataTransfer.getData('brand-id')
      if (!brandId) return
      const { x, y } = pixelToPercent(e.clientX, e.clientY)
      onPlaceBrand(brandId, x, y)
    },
    [onPlaceBrand]
  )

  // ===== Pointer events for repositioning placed brands + touch drag =====
  const pointerOffset = useRef({ dx: 0, dy: 0 })

  const handlePointerDownOnBrand = useCallback((e, brandId) => {
    e.preventDefault()
    e.stopPropagation()
    setDraggingPlaced(brandId)
    const rect = dropRef.current.getBoundingClientRect()
    const pos = placedBrands[brandId]
    const brandPixelX = rect.left + (pos.x / 100) * rect.width
    const brandPixelY = rect.top + ((100 - pos.y) / 100) * rect.height
    pointerOffset.current = {
      dx: brandPixelX - e.clientX,
      dy: brandPixelY - e.clientY,
    }
    // Capture pointer
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [placedBrands])

  const handlePointerMove = useCallback(
    (e) => {
      if (!draggingPlaced) return
      e.preventDefault()
      const adjustedX = e.clientX + pointerOffset.current.dx
      const adjustedY = e.clientY + pointerOffset.current.dy
      const { x, y } = pixelToPercent(adjustedX, adjustedY)
      onPlaceBrand(draggingPlaced, x, y)
    },
    [draggingPlaced, onPlaceBrand]
  )

  const handlePointerUp = useCallback(() => {
    setDraggingPlaced(null)
  }, [])

  // ===== Touch-based drag from bank to map =====
  useEffect(() => {
    function handleTouchMove(e) {
      if (!window.__dragBrandId) return
      e.preventDefault()
    }

    function handleTouchEnd(e) {
      if (!window.__dragBrandId) return
      const touch = e.changedTouches[0]
      if (!touch || !dropRef.current) {
        window.__dragBrandId = null
        return
      }
      const rect = dropRef.current.getBoundingClientRect()
      if (
        touch.clientX >= rect.left &&
        touch.clientX <= rect.right &&
        touch.clientY >= rect.top &&
        touch.clientY <= rect.bottom
      ) {
        const x = ((touch.clientX - rect.left) / rect.width) * 100
        const y = (1 - (touch.clientY - rect.top) / rect.height) * 100
        onPlaceBrand(window.__dragBrandId, clamp(x), clamp(y))
      }
      window.__dragBrandId = null
    }

    document.addEventListener('touchmove', handleTouchMove, { passive: false })
    document.addEventListener('touchend', handleTouchEnd)
    return () => {
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [onPlaceBrand])

  function clamp(v) {
    return Math.max(0, Math.min(100, v))
  }

  const xLow = axes.xAxis?.low || '←'
  const xHigh = axes.xAxis?.high || '→'
  const yLow = axes.yAxis?.low || '↓'
  const yHigh = axes.yAxis?.high || '↑'

  return (
    <div className="perceptual-map-wrapper" ref={ref}>
      <div
        className="perceptual-map"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Axis labels */}
        <span className="axis-label x-low">{xLow}</span>
        <span className="axis-label x-high">{xHigh}</span>
        <span className="axis-label y-low">{yLow}</span>
        <span className="axis-label y-high">{yHigh}</span>

        {/* Grid */}
        <div className="map-grid">
          <div className="map-grid-light">
            {[25, 75].map((pct) => (
              <div
                key={`v-${pct}`}
                className="grid-line-v"
                style={{ left: `${pct}%` }}
              />
            ))}
            {[25, 75].map((pct) => (
              <div
                key={`h-${pct}`}
                className="grid-line-h"
                style={{ top: `${pct}%` }}
              />
            ))}
          </div>
        </div>

        {/* Drop zone */}
        <div
          ref={dropRef}
          className={`map-drop-zone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* Placed brands */}
          {Object.entries(placedBrands).map(([brandId, pos]) => {
            const brand = brands.find((b) => b.id === brandId)
            if (!brand) return null
            return (
              <div
                key={brandId}
                className="placed-brand"
                style={{
                  left: `${pos.x}%`,
                  bottom: `${pos.y}%`,
                }}
                onPointerDown={(e) => handlePointerDownOnBrand(e, brandId)}
              >
                <div
                  className="brand-dot"
                  style={{ background: brand.color }}
                />
                <span className="brand-name">{brand.name}</span>
                <button
                  className="remove-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemoveBrand(brandId)
                  }}
                  title="Remove from map"
                >
                  ×
                </button>
              </div>
            )
          })}

          {/* Answer key overlay */}
          {showAnswerKey &&
            answerKey &&
            Object.entries(answerKey).map(([brandId, pos]) => {
              const brand = brands.find((b) => b.id === brandId)
              if (!brand) return null
              return (
                <div
                  key={`ans-${brandId}`}
                  className="answer-dot"
                  style={{
                    left: `${pos.x}%`,
                    bottom: `${pos.y}%`,
                  }}
                >
                  <span className="answer-label">{brand.name}</span>
                </div>
              )
            })}
        </div>
      </div>

      {showAnswerKey && (
        <div className="answer-key-legend">
          <span className="legend-dot" />
          Dashed circles = suggested answer key positions
        </div>
      )}
    </div>
  )
})

export default PerceptualMap

import { useState, useCallback } from 'react'

export default function BrandBank({ brands, placedBrands, onAddBrand }) {
  const [newName, setNewName] = useState('')

  const handleAdd = useCallback(() => {
    const name = newName.trim()
    if (!name) return
    onAddBrand(name)
    setNewName('')
  }, [newName, onAddBrand])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') handleAdd()
    },
    [handleAdd]
  )

  return (
    <div className="card">
      <div className="card-header">Brand Bank</div>
      <div className="card-body">
        <div className="brand-bank-list">
          {brands.map((brand) => {
            const isPlaced = brand.id in placedBrands
            return (
              <div
                key={brand.id}
                className={`brand-chip ${isPlaced ? 'on-map' : ''}`}
                style={{
                  background: isPlaced ? 'var(--gray-100)' : `${brand.color}18`,
                  color: isPlaced ? 'var(--gray-400)' : brand.color,
                  borderColor: isPlaced ? 'transparent' : `${brand.color}40`,
                }}
                draggable={!isPlaced}
                onDragStart={(e) => {
                  if (isPlaced) return
                  e.dataTransfer.setData('brand-id', brand.id)
                  e.dataTransfer.effectAllowed = 'move'
                }}
                onTouchStart={(e) => {
                  if (isPlaced) return
                  // Store brand info for touch-based drag
                  window.__dragBrandId = brand.id
                  window.__dragBrandEl = e.currentTarget
                }}
              >
                <span className="dot" style={{ background: brand.color }} />
                {brand.name}
              </div>
            )
          })}
        </div>
        <div className="add-brand-row">
          <input
            type="text"
            placeholder="Add custom brand..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={30}
          />
          <button onClick={handleAdd}>Add</button>
        </div>
      </div>
    </div>
  )
}

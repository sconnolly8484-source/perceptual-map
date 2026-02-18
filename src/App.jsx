import { useState, useCallback, useRef } from 'react'
import { AXIS_PRESETS, DEFAULT_BRANDS, ANSWER_KEYS } from './data'
import InstructionPanel from './components/InstructionPanel'
import AxisSelector from './components/AxisSelector'
import BrandBank from './components/BrandBank'
import PerceptualMap from './components/PerceptualMap'
import Toast from './components/Toast'
import { exportMapAsPng } from './export'

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState(AXIS_PRESETS[0])
  const [customAxes, setCustomAxes] = useState({
    xAxis: { low: '', high: '' },
    yAxis: { low: '', high: '' },
  })
  const [brands, setBrands] = useState(DEFAULT_BRANDS)
  // placedBrands: { [brandId]: { x: number, y: number } } — x,y as % of drop zone
  const [placedBrands, setPlacedBrands] = useState({})
  const [showAnswerKey, setShowAnswerKey] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState(null)
  const mapRef = useRef(null)

  const activeAxes = selectedPreset.id === 'custom' ? customAxes : selectedPreset

  const handlePresetChange = useCallback((presetId) => {
    const preset = AXIS_PRESETS.find((p) => p.id === presetId)
    if (preset) {
      setSelectedPreset(preset)
      setShowAnswerKey(false)
      setSubmitted(false)
    }
  }, [])

  const handlePlaceBrand = useCallback((brandId, x, y) => {
    setPlacedBrands((prev) => ({ ...prev, [brandId]: { x, y } }))
  }, [])

  const handleRemoveBrand = useCallback((brandId) => {
    setPlacedBrands((prev) => {
      const next = { ...prev }
      delete next[brandId]
      return next
    })
  }, [])

  const handleAddBrand = useCallback((name) => {
    const id = 'custom-' + Date.now()
    const hue = Math.floor(Math.random() * 360)
    setBrands((prev) => [...prev, { id, name, color: `hsl(${hue}, 55%, 45%)` }])
  }, [])

  const handleSubmit = useCallback(async () => {
    if (Object.keys(placedBrands).length === 0) {
      showToast('Place at least one brand on the map first.')
      return
    }
    setSubmitted(true)
    try {
      await exportMapAsPng(mapRef.current)
      showToast('Map exported as PNG!')
    } catch {
      showToast('Export failed — try right-clicking the map to save.')
    }
  }, [placedBrands])

  const handleToggleAnswerKey = useCallback(() => {
    if (!submitted) {
      showToast('Submit your map first to see the answer key.')
      return
    }
    setShowAnswerKey((prev) => !prev)
  }, [submitted])

  const handleReset = useCallback(() => {
    setPlacedBrands({})
    setShowAnswerKey(false)
    setSubmitted(false)
  }, [])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const answerKey = ANSWER_KEYS[selectedPreset.id] || null

  return (
    <>
      <header className="app-header">
        <div>
          <h1>Perceptual Map Exercise</h1>
          <span className="subtitle">Intro to Marketing — Loyola University Chicago</span>
        </div>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <InstructionPanel />
          <AxisSelector
            presets={AXIS_PRESETS}
            selected={selectedPreset}
            customAxes={customAxes}
            onPresetChange={handlePresetChange}
            onCustomAxesChange={setCustomAxes}
          />
          <BrandBank
            brands={brands}
            placedBrands={placedBrands}
            onAddBrand={handleAddBrand}
          />
        </aside>

        <main className="map-container">
          <div className="map-actions">
            <button className="btn btn-primary" onClick={handleSubmit}>
              Submit &amp; Export PNG
            </button>
            <button className="btn btn-secondary" onClick={handleToggleAnswerKey}>
              {showAnswerKey ? 'Hide Answer Key' : 'Show Answer Key'}
            </button>
            <button className="btn btn-outline" onClick={handleReset}>
              Reset Map
            </button>
          </div>

          <PerceptualMap
            ref={mapRef}
            axes={activeAxes}
            brands={brands}
            placedBrands={placedBrands}
            onPlaceBrand={handlePlaceBrand}
            onRemoveBrand={handleRemoveBrand}
            showAnswerKey={showAnswerKey}
            answerKey={answerKey}
          />
        </main>
      </div>

      {toast && <Toast message={toast} />}
    </>
  )
}

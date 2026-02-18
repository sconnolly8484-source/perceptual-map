export default function AxisSelector({
  presets,
  selected,
  customAxes,
  onPresetChange,
  onCustomAxesChange,
}) {
  const isCustom = selected.id === 'custom'

  function updateCustom(axis, end, value) {
    onCustomAxesChange((prev) => ({
      ...prev,
      [axis]: { ...prev[axis], [end]: value },
    }))
  }

  return (
    <div className="card">
      <div className="card-header">Axis Dimensions</div>
      <div className="card-body axis-selector">
        <select
          value={selected.id}
          onChange={(e) => onPresetChange(e.target.value)}
        >
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        {isCustom && (
          <div className="custom-axis-inputs">
            <div className="axis-input-group">
              <label>X-Axis</label>
              <div className="axis-input-row">
                <input
                  placeholder="Left label"
                  value={customAxes.xAxis.low}
                  onChange={(e) => updateCustom('xAxis', 'low', e.target.value)}
                />
                <span>↔</span>
                <input
                  placeholder="Right label"
                  value={customAxes.xAxis.high}
                  onChange={(e) => updateCustom('xAxis', 'high', e.target.value)}
                />
              </div>
            </div>
            <div className="axis-input-group">
              <label>Y-Axis</label>
              <div className="axis-input-row">
                <input
                  placeholder="Bottom label"
                  value={customAxes.yAxis.low}
                  onChange={(e) => updateCustom('yAxis', 'low', e.target.value)}
                />
                <span>↕</span>
                <input
                  placeholder="Top label"
                  value={customAxes.yAxis.high}
                  onChange={(e) => updateCustom('yAxis', 'high', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

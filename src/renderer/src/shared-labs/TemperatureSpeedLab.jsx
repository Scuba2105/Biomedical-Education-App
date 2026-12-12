import { useState, useMemo } from 'react'

const TEMP_PRESETS = [
  { label: 'Cold (10°C)', temp: 10 },
  { label: 'Room (20°C)', temp: 20 },
  { label: 'Body (37°C)', temp: 37 },
  { label: 'Warm (60°C)', temp: 60 }
]

// Normalized Maxwell-Boltzmann kinetic speed distribution for visual intuition
function speedDistribution(x, tempC) {
  const tempK = tempC + 273.15
  // Scale parameter shifts peak smoothly across 0..100 X-axis between 0°C and 100°C
  const scale = 22 + ((tempK - 273.15) / 100) * 16
  const ratio = x / scale
  return (ratio * ratio * Math.exp(-ratio * ratio)) / (scale * 0.45)
}

const ESCAPE_THRESHOLD = 46 // Bond-breaking kinetic energy threshold on 0..100 axis

export default function TemperatureSpeedLab() {
  const [tempC, setTempC] = useState(20)

  const { curvePath, escapeAreaPath, peakX, peakY } = useMemo(() => {
    const padLeft = 32
    const padRight = 14
    const padTop = 18
    const padBottom = 26
    const plotW = 380 - padLeft - padRight
    const plotH = 180 - padTop - padBottom
    const maxYScale = 0.037

    const toX = (val) => padLeft + (val / 100) * plotW
    const toY = (prob) => padTop + plotH - Math.min(prob / maxYScale, 1) * plotH

    const steps = 100
    const dx = 100 / steps
    const points = []
    const escapePoints = []

    let totalArea = 0
    let escapeArea = 0
    let maxProb = 0
    let maxVal = 0

    for (let i = 0; i <= steps; i += 1) {
      const val = i * dx
      const prob = speedDistribution(val, tempC)
      const x = toX(val)
      const y = toY(prob)

      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
      totalArea += prob * dx

      if (prob > maxProb) {
        maxProb = prob
        maxVal = val
      }

      if (val >= ESCAPE_THRESHOLD) {
        if (escapePoints.length === 0) {
          escapePoints.push(`${toX(ESCAPE_THRESHOLD).toFixed(1)},${toY(0).toFixed(1)}`)
        }
        escapePoints.push(`${x.toFixed(1)},${y.toFixed(1)}`)
        escapeArea += prob * dx
      }
    }

    if (escapePoints.length > 0) {
      escapePoints.push(`${toX(100).toFixed(1)},${toY(0).toFixed(1)}`)
    }

    const fractionEscaping = totalArea > 0 ? (escapeArea / totalArea) * 100 : 0
    // Baseline at 20°C (~11.5%) = 1.0x room-temperature evaporation rate
    const baselineAt20C = 11.5
    const rateMultiplier = (fractionEscaping / baselineAt20C).toFixed(1)

    return {
      curvePath: points.join(' '),
      escapeAreaPath: escapePoints.join(' '),
      peakX: toX(maxVal),
      peakY: toY(maxProb),
      escapePercent: fractionEscaping.toFixed(1),
      relativeRate: rateMultiplier
    }
  }, [tempC])

  const padLeft = 32
  const padRight = 14
  const padTop = 18
  const padBottom = 26
  const plotW = 380 - padLeft - padRight
  const toX = (val) => padLeft + (val / 100) * plotW

  const getFeedback = () => {
    if (tempC <= 15) {
      return (
        'At cold temperatures, most molecules cluster at low speeds well below the escape ' +
        'threshold—resulting in very slow evaporation and low humidity output.'
      )
    }
    if (tempC <= 26) {
      return (
        'Even at room temperature (20°C)—far below boiling—a small fraction of fast outlier ' +
        'molecules in the shaded tail have enough energy to break surface bonds and evaporate.'
      )
    }
    if (tempC <= 45) {
      return (
        'Warming the water chamber to body temperature (37°C) shifts the curve right, pushing ' +
        'roughly twice as many molecules past the escape threshold to humidify inspiratory gas.'
      )
    }
    return (
      'At high chamber temperatures, the curve flattens and shifts heavily past the threshold—' +
      'producing rapid vaporization that can quickly saturate and condense in cooler tubing.'
    )
  }

  return (
    <div className="lab-card">
      <div className="lab-header">
        <span className="lab-tag">INTERACTIVE EVAPORATION LAB</span>
        <h3>Temperature &amp; Molecular Escape</h3>
        <p>
          Lets explore the example of the application note a bit further. Adjust water temperature 
          to see how the speed distribution shifts and changes the number of molecules fast 
          enough to evaporate.
        </p>
      </div>

      {/* Temperature Scenario Presets */}
      <div className="lab-btn-group">
        {TEMP_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={`lab-btn-item ${tempC === preset.temp ? 'active' : ''}`}
            onClick={() => setTempC(preset.temp)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Distribution Curve with Evaporation Tail */}
      <div className="curve-wrapper">
        <svg viewBox="0 0 380 180" className="heating-svg">
          {/* Shaded Evaporation Zone */}
          {escapeAreaPath && <polygon points={escapeAreaPath} fill="rgba(56, 189, 248, 0.28)" />}

          {/* Bond-Breaking Threshold Line */}
          <line
            x1={toX(ESCAPE_THRESHOLD)}
            y1={padTop}
            x2={toX(ESCAPE_THRESHOLD)}
            y2={180 - padBottom}
            stroke="#fbbf24"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />

          {/* Axes */}
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={180 - padBottom}
            stroke="#475569"
            strokeWidth="1.5"
          />
          <line
            x1={padLeft}
            y1={180 - padBottom}
            x2={380 - padRight}
            y2={180 - padBottom}
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Axis Labels */}
          <text x={padLeft + 4} y={180 - padBottom + 14} textAnchor="start" className="svg-label">
            Slow Molecules
          </text>
          <text
            x={380 - padRight - 4}
            y={180 - padBottom + 14}
            textAnchor="end"
            className="svg-label"
          >
            Fast Molecules →
          </text>
          <text
            x={12}
            y={92}
            textAnchor="middle"
            transform="rotate(-90 12 92)"
            className="svg-label"
          >
            Number of Molecules
          </text>

          {/* Threshold & Peak Annotations */}
          <text
            x={toX(ESCAPE_THRESHOLD) + 6}
            y={padTop + 11}
            textAnchor="start"
            className="svg-plateau"
          >
            Evaporation Threshold →
          </text>
          <circle cx={peakX} cy={peakY} r="3.5" fill="#38bdf8" />

          {/* Main Curve */}
          <polyline
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            points={curvePath}
          />
        </svg>
      </div>

      {/* Application Note Connection */}
      <div className="lab-feedback">
        <p>{getFeedback()}</p>
      </div>
    </div>
  )
}

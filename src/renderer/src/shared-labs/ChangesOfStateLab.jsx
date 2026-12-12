import { useState, useMemo } from 'react'

// Heating curve segments for 1 kg of H2O from -20°C to 120°C (kJ/kg)
const CURVE_POINTS = [
  { heat: 0, temp: -20, stage: 'solid' },
  { heat: 42, temp: 0, stage: 'melting' }, // Solid warms to 0°C
  { heat: 376, temp: 0, stage: 'liquid' }, // Latent heat of fusion (+334 kJ/kg)
  { heat: 795, temp: 100, stage: 'boiling' }, // Liquid warms to 100°C (+419 kJ/kg)
  { heat: 3055, temp: 100, stage: 'gas' }, // Latent heat of vaporization (+2260 kJ/kg)
  { heat: 3100, temp: 120, stage: 'gas' } // Steam warms above 100°C
]

const STAGE_DETAILS = {
  solid: {
    label: 'Solid (Ice)',
    energyRole: 'Sensible Heat → Rising Kinetic Energy',
    bondStatus: 'Rigid crystal lattice intact; oscillation amplitude increases.',
    insight:
      'Added thermal energy increases molecular vibration speed, steadily raising temperature toward 0°C.'
  },
  melting: {
    label: 'Phase Change: Melting',
    energyRole: 'Latent Heat of Fusion → Breaking Solid Bonds',
    bondStatus: 'Lattice bonds breaking into sliding liquid clusters.',
    insight:
      'Temperature stays locked at 0°C! All incoming heat is consumed breaking rigid intermolecular bonds rather than raising molecular speed.'
  },
  liquid: {
    label: 'Liquid (Water)',
    energyRole: 'Sensible Heat → Rising Kinetic Energy',
    bondStatus: 'Sliding intermolecular bonds intact; molecules flow freely.',
    insight:
      'Once all ice has melted, added heat again increases average kinetic energy—raising liquid temperature toward 100°C.'
  },
  boiling: {
    label: 'Phase Change: Boiling',
    energyRole: 'Latent Heat of Vaporization → Escaping into Gas',
    bondStatus: 'Liquid bonds snapping completely; vapor bubbles forming throughout.',
    insight:
      'Temperature plateaus at 100°C! Vaporization requires massive latent energy (2,260 kJ/kg) to completely separate molecules into gas.'
  },
  gas: {
    label: 'Gas (Steam / Vapor)',
    energyRole: 'Sensible Heat → Rising Kinetic Energy',
    bondStatus: 'Intermolecular bonds broken; free high-speed motion.',
    insight:
      'With all liquid converted to gas, additional heat accelerates molecules further and raises vapor temperature.'
  }
}

function getStateAtHeat(heat) {
  if (heat <= 42) {
    const ratio = heat / 42
    return {
      temp: -20 + ratio * 20,
      stage: 'solid',
      phaseProgress: 0
    }
  }
  if (heat <= 376) {
    const ratio = (heat - 42) / (376 - 42)
    return {
      temp: 0,
      stage: 'melting',
      phaseProgress: Math.round(ratio * 100)
    }
  }
  if (heat <= 795) {
    const ratio = (heat - 376) / (795 - 376)
    return {
      temp: ratio * 100,
      stage: 'liquid',
      phaseProgress: 100
    }
  }
  if (heat <= 3055) {
    const ratio = (heat - 795) / (3055 - 795)
    return {
      temp: 100,
      stage: 'boiling',
      phaseProgress: Math.round(ratio * 100)
    }
  }
  const ratio = (heat - 3055) / (3100 - 3055)
  return {
    temp: 100 + ratio * 20,
    stage: 'gas',
    phaseProgress: 100
  }
}

export default function ChangesOfStateLab() {
  const [heatAdded, setHeatAdded] = useState(580)

  const { temp, stage, phaseProgress } = useMemo(() => getStateAtHeat(heatAdded), [heatAdded])
  const info = STAGE_DETAILS[stage]

  // SVG chart coordinate mapping (width: 380, height: 170)
  const padLeft = 42
  const padRight = 16
  const padTop = 16
  const padBottom = 26
  const plotW = 380 - padLeft - padRight
  const plotH = 170 - padTop - padBottom

  const toX = (h) => padLeft + (h / 3100) * plotW
  const toY = (t) => padTop + ((120 - t) / 140) * plotH

  const polylinePoints = CURVE_POINTS.map((pt) => `${toX(pt.heat)},${toY(pt.temp)}`).join(' ')
  const markerX = toX(heatAdded)
  const markerY = toY(temp)

  return (
    <div className="lab-card">
      <div className="lab-header">
        <span className="lab-tag">INTERACTIVE PHASE CHANGE LAB</span>
        <h3>Heating Curve &amp; Latent Heat</h3>
        <p>
          Add thermal energy to observe when heat raises temperature vs. when it breaks
          intermolecular bonds.
        </p>
      </div>

      {/* Quick Preset Stage Buttons */}
      <div className="preset-row">
        {[
          { label: 'Solid', heat: 20 },
          { label: 'Melting', heat: 210 },
          { label: 'Liquid', heat: 580 },
          { label: 'Boiling', heat: 1925 },
          { label: 'Gas', heat: 3080 }
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={`preset-pill ${info.label.includes(preset.label) ? 'active' : ''}`}
            onClick={() => setHeatAdded(preset.heat)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Interactive Heating Curve SVG */}
      <div className="curve-wrapper">
        <svg viewBox="0 0 380 170" className="heating-svg">
          {/* Reference dashed lines for 0°C and 100°C */}
          <line
            x1={padLeft}
            y1={toY(100)}
            x2={380 - padRight}
            y2={toY(100)}
            stroke="#334155"
            strokeDasharray="4 4"
          />
          <line
            x1={padLeft}
            y1={toY(0)}
            x2={380 - padRight}
            y2={toY(0)}
            stroke="#334155"
            strokeDasharray="4 4"
          />

          {/* Axes */}
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={170 - padBottom}
            stroke="#475569"
            strokeWidth="1.5"
          />
          <line
            x1={padLeft}
            y1={170 - padBottom}
            x2={380 - padRight}
            y2={170 - padBottom}
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Y-Axis Labels */}
          <text x={padLeft - 6} y={toY(100) + 4} textAnchor="end" className="svg-label">
            100°C
          </text>
          <text x={padLeft - 6} y={toY(0) + 4} textAnchor="end" className="svg-label">
            0°C
          </text>
          <text x={padLeft - 6} y={toY(-20) + 4} textAnchor="end" className="svg-label">
            -20°C
          </text>

          {/* X-Axis Label */}
          <text x={padLeft + plotW / 2} y={163} textAnchor="middle" className="svg-label">
            Thermal Energy Added (kJ / kg) →
          </text>

          {/* Plateau Region Annotations */}
          <text x={toX(209)} y={toY(0) - 7} textAnchor="middle" className="svg-plateau">
            Melting Plateau
          </text>
          <text x={toX(1925)} y={toY(100) - 7} textAnchor="middle" className="svg-plateau">
            Boiling Plateau (Latent Heat)
          </text>

          {/* Main Heating Curve */}
          <polyline
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Active Position Indicator */}
          <circle
            cx={markerX}
            cy={markerY}
            r="6"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Heat Energy Input Slider */}
      <div className="slider-control">
        <div className="slider-label">
          <span>Thermal Energy Added</span>
          <strong>{heatAdded} kJ/kg</strong>
        </div>
        <input
          type="range"
          min="0"
          max="3100"
          step="10"
          value={heatAdded}
          onChange={(e) => setHeatAdded(Number(e.target.value))}
        />
      </div>

      {/* Live Metrics */}
      <div className="metrics-row">
        <div className="metric-box">
          <span>Current State</span>
          <strong>
            {info.label}
            {stage === 'melting' || stage === 'boiling' ? ` (${phaseProgress}%)` : ''}
          </strong>
        </div>
        <div className="metric-box">
          <span>Measured Temperature</span>
          <strong>{temp.toFixed(1)} °C</strong>
        </div>
      </div>

      {/* Dynamic Explanation Banner */}
      <div className="lab-feedback">
        <p>
          <strong>{info.energyRole}:</strong> {info.insight}
        </p>
      </div>
    </div>
  )
}

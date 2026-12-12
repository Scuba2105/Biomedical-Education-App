import { useState, useEffect, useRef } from 'react'

// Standard full medical E-cylinder reference: 13,790 kPa (~2,000 psi) at 20°C (293.15 K)
const FULL_CYLINDER_KPA = 13790
const REF_TEMP_K = 293.15

export default function KineticPressureLab() {
  const [mode, setMode] = useState('chamber') // 'chamber' | 'cylinder'
  const [volumePct, setVolumePct] = useState(100)
  const [gasAmountPct, setGasAmountPct] = useState(50)
  const [tempC, setTempC] = useState(20)

  const canvasRef = useRef(null)
  const simRef = useRef({ mode, volumePct, gasAmountPct, tempC })

  useEffect(() => {
    simRef.current = { mode, volumePct, gasAmountPct, tempC }
  }, [mode, volumePct, gasAmountPct, tempC])

  const effectiveVolume = mode === 'cylinder' ? 100 : volumePct
  const tempK = tempC + 273.15

  // Proportional ideal-gas pressure scaled to a standard 13,790 kPa (2,000 psi) full cylinder at 20°C
  const pressureKpa = Math.round(
    FULL_CYLINDER_KPA * (gasAmountPct / 100) * (100 / effectiveVolume) * (tempK / REF_TEMP_K)
  )
  const pressurePsi = Math.round(pressureKpa * 0.145038)

  // Nominal room-temperature gauge reading for the current gas fill level
  const nominalKpa = Math.round(FULL_CYLINDER_KPA * (gasAmountPct / 100))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    const maxParticles = 48
    const radius = 5

    const particles = Array.from({ length: maxParticles }, () => {
      const angle = Math.random() * Math.PI * 2
      return {
        x: 30 + Math.random() * (width - 60),
        y: 25 + Math.random() * (height - 50),
        vx: Math.cos(angle),
        vy: Math.sin(angle)
      }
    })

    let animationId
    let wallFlash = 0

    const render = () => {
      const {
        mode: activeMode,
        volumePct: vol,
        gasAmountPct: amount,
        tempC: currentTempC
      } = simRef.current

      const curVol = activeMode === 'cylinder' ? 100 : vol
      const activeCount = Math.max(4, Math.round((amount / 100) * maxParticles))
      // Speed scales with sqrt(Kelvin)
      const speed = 1.4 + ((currentTempC + 273.15 - 260) / 70) * 2.6

      // Right wall moves inward as volume decreases in chamber mode
      const minRight = width * 0.32
      const maxRight = width - 8
      const rightWall =
        activeMode === 'cylinder'
          ? maxRight
          : minRight + ((curVol - 25) / 75) * (maxRight - minRight)

      ctx.clearRect(0, 0, width, height)

      // Decay wall collision flash
      wallFlash = Math.max(0, wallFlash - 0.06)

      // Draw chamber or cylinder outline
      ctx.strokeStyle = wallFlash > 0.1 ? `rgba(56, 189, 248, ${0.4 + wallFlash * 0.6})` : '#334155'
      ctx.lineWidth = 2.5
      ctx.strokeRect(8, 8, rightWall - 8, height - 16)

      // Draw movable piston wall in Chamber mode
      if (activeMode === 'chamber') {
        ctx.fillStyle = '#334155'
        ctx.fillRect(rightWall, 8, width - rightWall - 8, height - 16)
        ctx.strokeStyle = '#94a3b8'
        ctx.beginPath()
        ctx.moveTo(rightWall, 8)
        ctx.lineTo(rightWall, height - 8)
        ctx.stroke()
      }

      // Update and draw active molecules
      for (let i = 0; i < activeCount; i += 1) {
        const p = particles[i]
        p.x += p.vx * speed
        p.y += p.vy * speed

        if (p.x < 8 + radius) {
          p.x = 8 + radius
          p.vx = Math.abs(p.vx)
          wallFlash = Math.min(1, wallFlash + 0.15)
        } else if (p.x > rightWall - radius) {
          p.x = rightWall - radius
          p.vx = -Math.abs(p.vx)
          wallFlash = Math.min(1, wallFlash + 0.15)
        }

        if (p.y < 8 + radius) {
          p.y = 8 + radius
          p.vy = Math.abs(p.vy)
          wallFlash = Math.min(1, wallFlash + 0.15)
        } else if (p.y > height - 8 - radius) {
          p.y = height - 8 - radius
          p.vy = -Math.abs(p.vy)
          wallFlash = Math.min(1, wallFlash + 0.15)
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = '#38bdf8'
        ctx.fill()
      }

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animationId)
  }, [])

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode)
    if (nextMode === 'cylinder') {
      setVolumePct(100)
      setGasAmountPct(50)
      setTempC(20)
    }
  }

  return (
    <div className="lab-card">
      <div className="lab-header">
        <span className="lab-tag">INTERACTIVE PRESSURE LAB</span>
        <h3>Kinetic Collisions &amp; Cylinder Pressure</h3>
        <p>
          Explore how container volume, gas quantity, and temperature alter molecular wall
          collisions and gauge pressure.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="lab-btn-group">
        <button
          type="button"
          className={`lab-btn-item ${mode === 'chamber' ? 'active' : ''}`}
          onClick={() => handleModeSwitch('chamber')}
        >
          Variable Chamber
        </button>
        <button
          type="button"
          className={`lab-btn-item ${mode === 'cylinder' ? 'active' : ''}`}
          onClick={() => handleModeSwitch('cylinder')}
        >
          Medical Gas Cylinder
        </button>
      </div>

      {/* Particle Collision Canvas */}
      <div className="particle-chamber-wrapper">
        <canvas ref={canvasRef} width={380} height={175} className="particle-canvas" />
      </div>

      {/* Live Pressure Gauge Readout */}
      <div className="metrics-row">
        <div className="metric-box">
          <span>Measured Pressure</span>
          <strong style={{ color: '#38bdf8' }}>
            {pressureKpa.toLocaleString()} kPa ({pressurePsi.toLocaleString()} psi)
          </strong>
        </div>
        <div className="metric-box">
          <span>{mode === 'cylinder' ? 'True Gas Fill Level' : 'Container Volume'}</span>
          <strong>
            {mode === 'cylinder'
              ? `${gasAmountPct}% (${nominalKpa.toLocaleString()} kPa @ 20°C)`
              : `${volumePct}%`}
          </strong>
        </div>
      </div>

      {/* Interactive Controls */}
      {mode === 'chamber' ? (
        <div className="slider-control">
          <div className="slider-label">
            <span>Container Volume</span>
            <strong>{volumePct}%</strong>
          </div>
          <input
            type="range"
            min="25"
            max="100"
            value={volumePct}
            onChange={(e) => setVolumePct(Number(e.target.value))}
          />
        </div>
      ) : (
        <div className="lab-btn-group">
          {[
            { label: 'Cold Bay (5°C)', temp: 5 },
            { label: 'Room (20°C)', temp: 20 },
            { label: 'Warm Ward (45°C)', temp: 45 }
          ].map((preset) => (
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
      )}

      <div className="slider-control">
        <div className="slider-label">
          <span>Amount of Gas (Molecules)</span>
          <strong>{gasAmountPct}%</strong>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={gasAmountPct}
          onChange={(e) => setGasAmountPct(Number(e.target.value))}
        />
      </div>

      <div className="slider-control">
        <div className="slider-label">
          <span>Gas Temperature</span>
          <strong>{tempC}°C</strong>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={tempC}
          onChange={(e) => setTempC(Number(e.target.value))}
        />
      </div>

      {/* Dynamic Feedback Banner */}
      <div className="lab-feedback">
        {mode === 'chamber' ? (
          <p>
            <strong>Collision Density &amp; Speed:</strong> Shrinking volume or adding molecules
            crowds impacts per unit area, while raising temperature makes each impact hit harder
            and more frequently.
          </p>
        ) : (
          <p>
            <strong>Cylinder Gauge Accuracy:</strong> Because a steel cylinder has a rigid fixed
            volume, leaving a {gasAmountPct}% filled tank in a cold dock (5°C) makes it read{' '}
            {Math.round(nominalKpa * (278.15 / REF_TEMP_K)).toLocaleString()} kPa instead of{' '}
            {nominalKpa.toLocaleString()} kPa—even though no gas escaped.
          </p>
        )}
      </div>
    </div>
  )
}

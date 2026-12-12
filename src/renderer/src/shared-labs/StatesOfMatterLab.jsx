import { useState, useEffect, useRef } from 'react'

const STATE_CONFIG = {
  solid: {
    label: 'Solid',
    shape: 'Fixed Shape',
    volume: 'Fixed Volume',
    energyBalance: 'High Potential Energy (Strong Bonds)',
    summary:
      'Strong intermolecular bonds lock molecules into a rigid lattice. Increasing temperature ' +
      'increases oscillation amplitude, but molecules stay fixed in place.'
  },
  liquid: {
    label: 'Liquid',
    shape: 'Takes Container Shape',
    volume: 'Fixed Volume',
    energyBalance: 'Balanced PE & KE (Sliding Bonds)',
    summary:
      'Intermolecular forces keep molecules packed closely together at the bottom of the vessel ' +
      'while allowing them to slide past one another and flow.'
  },
  gas: {
    label: 'Gas',
    shape: 'Fills Entire Container',
    volume: 'Compressible Volume',
    energyBalance: 'High Kinetic Energy (Negligible Bonds)',
    summary:
      'Weak intermolecular forces allow molecules to move freely at high speed, expanding to ' +
      'completely fill any container they occupy.'
  }
}

export default function StatesOfMatterLab() {
  const [matterState, setMatterState] = useState('solid')
  const [temperature, setTemperature] = useState(40)
  const canvasRef = useRef(null)
  const stateRef = useRef({ matterState, temperature })

  useEffect(() => {
    stateRef.current = { matterState, temperature }
  }, [matterState, temperature])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    const cols = 6
    const rows = 5
    const totalParticles = cols * rows
    const radius = 6

    // Initialize particles with both lattice anchor points and free positions
    const particles = Array.from({ length: totalParticles }, (_, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      const spacingX = 28
      const spacingY = 26
      const startX = width / 2 - ((cols - 1) * spacingX) / 2
      const startY = height - 24 - (rows - 1) * spacingY

      const homeX = startX + col * spacingX
      const homeY = startY + row * spacingY
      const angle = Math.random() * Math.PI * 2

      return {
        homeX,
        homeY,
        x: homeX,
        y: homeY,
        vx: Math.cos(angle),
        vy: Math.sin(angle),
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2
      }
    })

    let animationId
    let tick = 0

    const render = () => {
      const { matterState: activeState, temperature: temp } = stateRef.current
      const tempFactor = 0.2 + (temp / 100) * 1.8
      tick += 0.08 * tempFactor

      ctx.clearRect(0, 0, width, height)

      // Draw subtle container walls
      ctx.strokeStyle = '#334155'
      ctx.lineWidth = 2
      ctx.strokeRect(1, 1, width - 2, height - 2)

      // Draw lattice bonds in solid state
      if (activeState === 'solid') {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)'
        ctx.lineWidth = 1.5
        for (let i = 0; i < particles.length; i += 1) {
          const col = i % cols
          const row = Math.floor(i / cols)
          if (col < cols - 1) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[i + 1].x, particles[i + 1].y)
            ctx.stroke()
          }
          if (row < rows - 1) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[i + cols].x, particles[i + cols].y)
            ctx.stroke()
          }
        }
      }

      // Update & draw particles
      particles.forEach((p) => {
        if (activeState === 'solid') {
          const amp = 1 + (temp / 100) * 4.5
          p.x = p.homeX + Math.sin(tick + p.phaseX) * amp
          p.y = p.homeY + Math.cos(tick * 1.1 + p.phaseY) * amp
        } else if (activeState === 'liquid') {
          const speed = 0.5 + (temp / 100) * 1.8
          p.x += p.vx * speed
          p.y += p.vy * speed

          const liquidCeiling = height * 0.54
          if (p.x < radius + 4) {
            p.x = radius + 4
            p.vx = Math.abs(p.vx)
          } else if (p.x > width - radius - 4) {
            p.x = width - radius - 4
            p.vx = -Math.abs(p.vx)
          }

          if (p.y < liquidCeiling) {
            p.y = liquidCeiling
            p.vy = Math.abs(p.vy)
          } else if (p.y > height - radius - 4) {
            p.y = height - radius - 4
            p.vy = -Math.abs(p.vy)
          }
        } else {
          // Gas: full-container high-speed motion
          const speed = 1.2 + (temp / 100) * 4.5
          p.x += p.vx * speed
          p.y += p.vy * speed

          if (p.x < radius + 4) {
            p.x = radius + 4
            p.vx = Math.abs(p.vx)
          } else if (p.x > width - radius - 4) {
            p.x = width - radius - 4
            p.vx = -Math.abs(p.vx)
          }

          if (p.y < radius + 4) {
            p.y = radius + 4
            p.vy = Math.abs(p.vy)
          } else if (p.y > height - radius - 4) {
            p.y = height - radius - 4
            p.vy = -Math.abs(p.vy)
          }
        }

        // Draw molecule sphere
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = activeState === 'gas' ? '#38bdf8' : '#0ea5e9'
        ctx.fill()
        ctx.strokeStyle = '#e0f2fe'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animationId)
  }, [])

  const currentInfo = STATE_CONFIG[matterState]

  return (
    <div className="lab-card">
      <div className="lab-header">
        <span className="lab-tag">INTERACTIVE STATES OF MATTER</span>
        <h3>States of Matter Explorer</h3>
        <p>
          Change the state of matter to observe how molecules behave in solid, liquid, and gas
          states. You can also adjust the temperature to gain insight into its effect on
          molecular motion.
        </p>
      </div>

      {/* 3-State Selector */}
      <div className="lab-btn-group">
        {['solid', 'liquid', 'gas'].map((stateKey) => (
          <button
            key={stateKey}
            type="button"
            className={`lab-btn-item ${matterState === stateKey ? 'active' : ''}`}
            onClick={() => setMatterState(stateKey)}
          >
            {STATE_CONFIG[stateKey].label}
          </button>
        ))}
      </div>

      {/* Live Particle Chamber */}
      <div className="particle-chamber-wrapper">
        <canvas ref={canvasRef} width={380} height={210} className="particle-canvas" />
      </div>

      {/* Temperature / Kinetic Energy Slider */}
      <div className="slider-control">
        <div className="slider-label">
          <span>Temperature</span>
          <strong>{temperature}%</strong>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
      </div>

      {/* State Properties Readout */}
      <div className="metrics-row">
        <div className="metric-box">
          <span>Shape Behavior</span>
          <strong>{currentInfo.shape}</strong>
        </div>
        <div className="metric-box">
          <span>Volume Behavior</span>
          <strong>{currentInfo.volume}</strong>
        </div>
      </div>

      {/* Dynamic Explanation Banner */}
      <div className="lab-feedback">
        <p>
          <strong>{currentInfo.energyBalance}:</strong> {currentInfo.summary}
        </p>
      </div>
    </div>
  )
}

import PropTypes from 'prop-types'

export default function SplitWorkspace({
  step,
  labRegistry = {},
  onPrev,
  onNext,
  hasPrev,
  hasNext
}) {
  if (!step) {
    return (
      <main className="workspace-empty">
        <div className="empty-box">
          <h2>Select a Topic</h2>
          <p>Choose a lesson step from the sidebar to begin.</p>
        </div>
      </main>
    )
  }

  const ActiveLab = step.labId ? labRegistry[step.labId] : null

  return (
    <main className="workspace-container">
      <div className="split-panes">
        {/* Left Sub-Pane: Theory & Bench Notes */}
        <section className="content-pane">
          {step.type && <span className="step-badge">{step.type.toUpperCase()}</span>}
          <h1 className="step-heading">{step.title}</h1>

          <div className="step-body">{step.content || 'Content coming soon for this topic.'}</div>

          {step.formula && (
            <div className="formula-card">
              <code>{step.formula}</code>
            </div>
          )}

          {step.bmetNote && (
            <div className="bmet-note">
              <strong>BMET Bench Note:</strong> {step.bmetNote}
            </div>
          )}
        </section>

        {/* Right Sub-Pane: Pluggable Interactive Canvas */}
        <section className="sandbox-pane">
          {ActiveLab ? (
            <ActiveLab />
          ) : (
            <div className="sandbox-slot">
              <span>Interactive Canvas</span>
              <small>Attach a labId to this step to display a simulator or diagram.</small>
            </div>
          )}
        </section>
      </div>

      {/* Bottom Step Navigation Footer */}
      <footer className="workspace-footer">
        <button type="button" className="nav-btn" onClick={onPrev} disabled={!hasPrev}>
          ← Previous
        </button>
        <button type="button" className="nav-btn primary" onClick={onNext} disabled={!hasNext}>
          Next →
        </button>
      </footer>
    </main>
  )
}

SplitWorkspace.propTypes = {
  step: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    type: PropTypes.string,
    content: PropTypes.string,
    formula: PropTypes.string,
    bmetNote: PropTypes.string,
    labId: PropTypes.string
  }),
  labRegistry: PropTypes.objectOf(PropTypes.elementType),
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  hasPrev: PropTypes.bool.isRequired,
  hasNext: PropTypes.bool.isRequired
}

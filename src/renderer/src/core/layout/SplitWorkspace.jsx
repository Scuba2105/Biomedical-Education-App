import PropTypes from 'prop-types'

function renderBlock(block, index) {
  switch (block.type) {
    case 'subheading':
      return (
        <h2 key={index} className="block-subheading">
          {block.text}
        </h2>
      )
    case 'paragraph':
      return (
        <p key={index} className="block-paragraph">
          {block.text}
        </p>
      )
    case 'list':
      return (
        <ul key={index} className="block-list">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case 'formula':
      return (
        <div key={index} className="formula-card">
          <code>{block.expression}</code>
          {block.caption && <small className="formula-caption">{block.caption}</small>}
        </div>
      )
    case 'image':
      return (
        <figure key={index} className="block-figure">
          <img src={block.src} alt={block.alt || ''} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'bmet-note':
      return (
        <div key={index} className="bmet-note">
          <strong>BME Bench Note:</strong> {block.text}
        </div>
      )
    default:
      return null
  }
}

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
        {/* Left Sub-Pane: Long-Form Rich Content */}
        <section className="content-pane">
          <div className="content-inner">
            {step.type && <span className="step-badge">{step.type.toUpperCase()}</span>}
            <h1 className="step-heading">{step.title}</h1>

            {Array.isArray(step.blocks) && step.blocks.length > 0 ? (
              <div className="blocks-container">{step.blocks.map(renderBlock)}</div>
            ) : (
              <div className="blocks-container">
                <p className="block-paragraph">
                  {step.content || 'Content coming soon for this topic.'}
                </p>

                {step.formula && (
                  <div className="formula-card">
                    <code>{step.formula}</code>
                  </div>
                )}

                {step.bmetNote && (
                  <div className="bmet-note">
                    <strong>BME Bench Note:</strong> {step.bmetNote}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Sub-Pane: Pluggable Interactive Canvas */}
        <section className="sandbox-pane">
          {ActiveLab ? (
            <ActiveLab />
          ) : (
            <div className="sandbox-slot">
              <span>Interactive Canvas</span>
              <small>Attach a labId to this step to display a simulator or exercise.</small>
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
    labId: PropTypes.string,
    blocks: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf(['subheading', 'paragraph', 'list', 'formula', 'image', 'bmet-note']).isRequired,
        text: PropTypes.string,
        items: PropTypes.arrayOf(PropTypes.string),
        expression: PropTypes.string,
        caption: PropTypes.string,
        src: PropTypes.string,
        alt: PropTypes.string
      })
    )
  }),
  labRegistry: PropTypes.objectOf(PropTypes.elementType),
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  hasPrev: PropTypes.bool.isRequired,
  hasNext: PropTypes.bool.isRequired
}

/* eslint-disable prettier/prettier */
import PropTypes from 'prop-types'

export default function Sidebar({ isOpen, modules, activeStepId, onSelectStep }) {
  if (!isOpen) return null

  return (
    <aside className="sidebar">
      {modules.map((mod) => (
        <div key={mod.id} className="module-group">
          <div className="module-title">{mod.title}</div>

          {mod.lessons.map((lesson) => (
            <div key={lesson.id} className="lesson-group">
              <div className="lesson-title">{lesson.title}</div>

              {lesson.steps.length === 0 ? (
                <div className="empty-lesson">No topics added yet</div>
              ) : (
                <ul className="step-list">
                  {lesson.steps.map((step) => (
                    <li key={step.id}>
                      <button
                        type="button"
                        className={`step-btn ${step.id === activeStepId ? 'active' : ''}`}
                        onClick={() => onSelectStep(step)}
                      >
                        {step.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      ))}
    </aside>
  )
}

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  modules: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      lessons: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string.isRequired,
          title: PropTypes.string.isRequired,
          steps: PropTypes.arrayOf(
            PropTypes.shape({
              id: PropTypes.string.isRequired,
              title: PropTypes.string.isRequired
            })
          ).isRequired
        })
      ).isRequired
    })
  ).isRequired,
  activeStepId: PropTypes.string,
  onSelectStep: PropTypes.func.isRequired
}

/* eslint-disable prettier/prettier */
import PropTypes from 'prop-types'

export default function TopBar({ activeCourseName, onBackToHome, isSidebarOpen, onToggleSidebar }) {
  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          ☰
        </button>

        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <button type="button" className="breadcrumb-link" onClick={onBackToHome}>
            Home
          </button>
          <span className="divider">/</span>
          <span className="breadcrumb-current">{activeCourseName}</span>
        </nav>
      </div>
    </header>
  )
}

TopBar.propTypes = {
  activeCourseName: PropTypes.string.isRequired,
  onBackToHome: PropTypes.func.isRequired,
  isSidebarOpen: PropTypes.bool.isRequired,
  onToggleSidebar: PropTypes.func.isRequired
}

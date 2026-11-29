/* eslint-disable prettier/prettier */
import { useState } from 'react'
import PropTypes from 'prop-types'

export default function HomeView({ courses, onSelectCourse }) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCourses = courses.filter((course) => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return true
    return (
      course.name.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query)
    )
  })

  return (
    <div className="home-view">
      <header className="home-header">
        <div className="header-text">
          <h1>Medical Device Principles</h1>
          <p>Select a medical device to explore its underlying principles and applications.</p>
        </div>
      </header>

      <div className="catalog-toolbar">
        <div className="search-wrapper">
          <svg
            className="search-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="device-search"
            placeholder="Filter devices or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="no-results">
          No devices match &ldquo;{searchQuery}&rdquo;. Try a different keyword.
        </div>
      ) : (
        <div className="device-grid">
          {filteredCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              className={`device-card ${course.comingSoon ? 'disabled' : ''}`}
              disabled={course.comingSoon}
              onClick={() => onSelectCourse(course.id)}
            >
              <div className="card-top">
                <span className="device-category">{course.category}</span>
                {course.comingSoon && <span className="soon-tag">Coming Soon</span>}
              </div>
              <h2>{course.name}</h2>
              <p>{course.description}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

HomeView.propTypes = {
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      comingSoon: PropTypes.bool
    })
  ).isRequired,
  onSelectCourse: PropTypes.func.isRequired
}

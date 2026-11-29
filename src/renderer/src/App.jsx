import { useState } from 'react'
import HomeView from './core/layout/HomeView'
import TopBar from './core/layout/TopBar'
import './App.css'

const TEMP_COURSES = [
  {
    id: 'ventilators',
    name: 'Mechanical Ventilation',
    category: 'Respiratory Care',
    description: 'Gas laws, fluid dynamics, pneumatic circuits, and sensor fundamentals.'
  },
  {
    id: 'infusion-pumps',
    name: 'Infusion Pumps',
    category: 'Drug Delivery',
    description: 'Flow accuracy, occlusion pressure sensors, and peristaltic mechanisms.',
    comingSoon: true
  }
]

export default function App() {
  const [activeCourseId, setActiveCourseId] = useState(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const activeCourse = TEMP_COURSES.find((c) => c.id === activeCourseId)

  if (!activeCourse) {
    return <HomeView courses={TEMP_COURSES} onSelectCourse={setActiveCourseId} />
  }

  return (
    <div className="app-shell">
      <TopBar
        activeCourseName={activeCourse.name}
        onBackToHome={() => setActiveCourseId(null)}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />
    </div>
  )
}

import { useState, useMemo } from 'react'
import { ALL_COURSES } from './courses'
import HomeView from './core/layout/HomeView'
import TopBar from './core/layout/TopBar'
import Sidebar from './core/layout/Sidebar'
import SplitWorkspace from './core/layout/SplitWorkspace'
import './App.css'

export default function App() {
  const [activeCourseId, setActiveCourseId] = useState(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeStepId, setActiveStepId] = useState(null)

  const activeCourse = ALL_COURSES.find((c) => c.id === activeCourseId)

  const allSteps = useMemo(() => {
    if (!activeCourse) return []
    return activeCourse.modules.flatMap((mod) => mod.lessons.flatMap((lesson) => lesson.steps))
  }, [activeCourse])

  const currentIndex = allSteps.findIndex((s) => s.id === activeStepId)
  const activeStep = currentIndex >= 0 ? allSteps[currentIndex] : null

  const handleSelectCourse = (courseId) => {
    setActiveCourseId(courseId)
    const selected = ALL_COURSES.find((c) => c.id === courseId)
    const firstStep = selected?.modules?.[0]?.lessons?.[0]?.steps?.[0]
    setActiveStepId(firstStep?.id || null)
  }

  if (!activeCourse) {
    return <HomeView courses={ALL_COURSES} onSelectCourse={handleSelectCourse} />
  }

  return (
    <div className="app-shell">
      <TopBar
        activeCourseName={activeCourse.name}
        onBackToHome={() => setActiveCourseId(null)}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />

      <div className="app-body">
        <Sidebar
          isOpen={isSidebarOpen}
          modules={activeCourse.modules}
          activeStepId={activeStep?.id}
          onSelectStep={(step) => setActiveStepId(step.id)}
        />

        <SplitWorkspace
          step={activeStep}
          hasPrev={currentIndex > 0}
          hasNext={currentIndex >= 0 && currentIndex < allSteps.length - 1}
          onPrev={() => setActiveStepId(allSteps[currentIndex - 1].id)}
          onNext={() => setActiveStepId(allSteps[currentIndex + 1].id)}
        />
      </div>
    </div>
  )
}

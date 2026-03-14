import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingPoweredBadge from './components/layout/FloatingPoweredBadge'
import HomePage from './pages/HomePage'
import StudentDashboard from './pages/StudentDashboard'
import RecruiterDashboard from './pages/RecruiterDashboard'
import InsightsPage from './pages/InsightsPage'

export default function App() {
  const location = useLocation()
  return (
    <div>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="/insights" element={<InsightsPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <FloatingPoweredBadge />
    </div>
  )
}

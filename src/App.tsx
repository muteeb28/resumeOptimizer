import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ResumeOptimizer from './pages/ResumeOptimizer'
import RefundPolicy from './pages/RefundPolicy'
import ComingSoon from './pages/ComingSoon'
import ResumeTips from './pages/ResumeTips'
import CareerGuide from './pages/CareerGuide'
import ATSGuide from './pages/ATSGuide'
import JobSearch from './pages/JobSearch'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/optimize" element={<ResumeOptimizer />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/resume-tips" element={<ResumeTips />} />
        <Route path="/career-guide" element={<CareerGuide />} />
        <Route path="/ats-guide" element={<ATSGuide />} />
        <Route path="/job-search" element={<JobSearch />} />
      </Routes>
    </Router>
  )
}

export default App

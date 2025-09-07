import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ResumeOptimizer from './pages/ResumeOptimizer'
import RefundPolicy from './pages/RefundPolicy'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/optimize" element={<ResumeOptimizer />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
      </Routes>
    </Router>
  )
}

export default App
